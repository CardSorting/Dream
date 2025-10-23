import { NextRequest, NextResponse } from 'next/server'
import { bunnyCDN } from '@/lib/bunnycdn'
import { redisUtils } from '@/lib/redis'
import { getSupabaseClient } from '@/lib/supabase'
import { DatabaseService } from '@/lib/database'

export async function POST(request: NextRequest) {
  try {
    // Get the authorization header
    const authHeader = request.headers.get('authorization')
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 401 }
      )
    }

    const token = authHeader.split(' ')[1]
    
    // Verify the JWT token
    const supabase = getSupabaseClient()
    const { data: { user }, error: authError } = await supabase.auth.getUser(token)
    
    if (authError || !user) {
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 401 }
      )
    }

    const body = await request.json()
    const { prompt, image_base64, options = {} } = body

    if (!prompt || !image_base64) {
      return NextResponse.json(
        { error: 'Prompt and image_base64 are required' },
        { status: 400 }
      )
    }

    // Check if user can generate content
    const canGenerate = await DatabaseService.canUserGenerateContent(user.id, 'video')
    if (!canGenerate) {
      return NextResponse.json(
        { error: 'You have reached your monthly video generation limit. Please upgrade your plan.' },
        { status: 403 }
      )
    }

    // Check cache first
    const cacheKey = `video:${JSON.stringify({ prompt, image_base64, options })}`
    const cached = await redisUtils.get(cacheKey)
    
    if (cached) {
      // Still track usage even for cached results
      await DatabaseService.incrementUsageCounter(user.id, 'video', 5) // Videos cost more credits
      
      return NextResponse.json({ 
        success: true, 
        data: cached,
        cached: true 
      })
    }

    // Create generation record
    const generationId = await DatabaseService.createGeneration({
      user_id: user.id,
      type: 'video',
      prompt,
      options: { ...options, image_base64: 'provided' } // Don't store the actual base64 data
    })

    if (!generationId) {
      return NextResponse.json(
        { error: 'Failed to create generation record' },
        { status: 500 }
      )
    }

    const startTime = Date.now()

    try {
      // Generate video using Supabase Edge Function
      const edgeFunctionResponse = await fetch(`${process.env.NEXT_PUBLIC_SUPABASE_URL}/functions/v1/runpod-video-generator`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${process.env.SUPABASE_ANON_KEY}`
        },
        body: JSON.stringify({
          image_base64,
          prompt,
          width: options.width || 480,
          height: options.height || 832,
          length: options.length || 81,
          steps: options.steps || 10,
          seed: options.seed || 42,
          cfg: options.cfg || 2.0,
          context_overlap: options.context_overlap || 48,
          api_key: process.env.RUNPOD_API_KEY
        })
      })

      if (!edgeFunctionResponse.ok) {
        throw new Error(`Edge function error: ${edgeFunctionResponse.status} ${edgeFunctionResponse.statusText}`)
      }

      const edgeResult = await edgeFunctionResponse.json()
      
      if (!edgeResult.success || !edgeResult.video) {
        throw new Error(edgeResult.error || 'Failed to generate video')
      }

      // Upload video to BunnyCDN
      const videoPath = `generated-videos/${Date.now()}-${Math.random().toString(36).substr(2, 9)}.mp4`
      
      // Decode base64 video data
      const videoData = edgeResult.video.includes(',') 
        ? edgeResult.video.split(',')[1] 
        : edgeResult.video
      
      const videoBuffer = Buffer.from(videoData, 'base64')
      
      // Upload to BunnyCDN
      const videoUrl = await bunnyCDN.uploadFromBuffer(
        videoBuffer,
        videoPath,
        'video/mp4'
      )

      const processingTime = Date.now() - startTime

      // Update generation record with success
      await DatabaseService.updateGeneration(generationId, {
        status: 'completed',
        result_url: videoUrl,
        processing_time_ms: processingTime,
        completed_at: new Date().toISOString()
      })

      // Increment usage counter
      await DatabaseService.incrementUsageCounter(user.id, 'video', 5)

      const responseData = {
        id: generationId,
        prompt,
        options,
        video_url: videoUrl,
        job_id: edgeResult.job_id,
        generated_at: new Date().toISOString(),
        processing_time_ms: processingTime
      }

      // Cache the result for 1 hour
      await redisUtils.set(cacheKey, responseData, 3600)

      return NextResponse.json({
        success: true,
        data: responseData,
      })

    } catch (error) {
      // Update generation record with failure
      await DatabaseService.updateGeneration(generationId, {
        status: 'failed',
        error_message: error instanceof Error ? error.message : 'Unknown error',
        processing_time_ms: Date.now() - startTime
      })

      throw error
    }

  } catch (error) {
    console.error('Video generation error:', error)
    return NextResponse.json(
      { error: 'Failed to start video generation' },
      { status: 500 }
    )
  }
}

