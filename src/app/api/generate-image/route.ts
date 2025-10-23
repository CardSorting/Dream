import { NextRequest, NextResponse } from 'next/server'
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
    const { prompt, options = {} } = body

    if (!prompt) {
      return NextResponse.json(
        { error: 'Prompt is required' },
        { status: 400 }
      )
    }

    // Check if user can generate content
    const canGenerate = await DatabaseService.canUserGenerateContent(user.id, 'image')
    if (!canGenerate) {
      return NextResponse.json(
        { error: 'You have reached your monthly image generation limit. Please upgrade your plan.' },
        { status: 403 }
      )
    }

    // Check cache first
    const cacheKey = `image:${JSON.stringify({ prompt, options })}`
    const cached = await redisUtils.get(cacheKey)
    
    if (cached) {
      // Still track usage even for cached results
      await DatabaseService.incrementUsageCounter(user.id, 'image', 1)
      
      return NextResponse.json({ 
        success: true, 
        data: cached,
        cached: true 
      })
    }

    // Create generation record
    const generationId = await DatabaseService.createGeneration({
      user_id: user.id,
      type: 'image',
      prompt,
      options
    })

    if (!generationId) {
      return NextResponse.json(
        { error: 'Failed to create generation record' },
        { status: 500 }
      )
    }

    const startTime = Date.now()

    try {
      // Generate image using Supabase Edge Function
      const edgeFunctionResponse = await fetch(`${process.env.NEXT_PUBLIC_SUPABASE_URL}/functions/v1/comfyui-image-generator`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${process.env.SUPABASE_ANON_KEY}`
        },
        body: JSON.stringify({
          prompt,
          width: options.width || 1024,
          height: options.height || 1024,
          steps: options.steps || 28,
          cfg: options.cfg || 6.0,
          seed: options.seed || 156680208700286
        })
      })

      if (!edgeFunctionResponse.ok) {
        throw new Error(`Edge function error: ${edgeFunctionResponse.status} ${edgeFunctionResponse.statusText}`)
      }

      const edgeResult = await edgeFunctionResponse.json()
      
      if (!edgeResult.success || !edgeResult.images || edgeResult.images.length === 0) {
        throw new Error(edgeResult.error || 'Failed to generate image')
      }

      // Use the first generated image URL (images are already uploaded to cloud storage)
      const imageUrl = edgeResult.images[0]

      const processingTime = Date.now() - startTime

      // Update generation record with success
      await DatabaseService.updateGeneration(generationId, {
        status: 'completed',
        result_url: imageUrl,
        processing_time_ms: processingTime,
        completed_at: new Date().toISOString(),
        image_width: options.width || 1024,
        image_height: options.height || 1024,
        image_format: 'png'
      })

      // Increment usage counter
      await DatabaseService.incrementUsageCounter(user.id, 'image', 1)

      const responseData = {
        id: generationId,
        prompt,
        options,
        image_url: imageUrl,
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
    console.error('Image generation error:', error)
    return NextResponse.json(
      { error: 'Failed to generate image' },
      { status: 500 }
    )
  }
}
