'use client'

import { useState } from 'react'
import { ProtectedRoute } from '@/components/ProtectedRoute'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Loader2, Download, RefreshCw, Play } from 'lucide-react'

export default function VideoPage() {
  const [prompt, setPrompt] = useState('')
  const [isGenerating, setIsGenerating] = useState(false)
  const [jobId, setJobId] = useState<string | null>(null)
  const [videoUrl, setVideoUrl] = useState<string | null>(null)
  const [error, setError] = useState<string | null>(null)

  const handleGenerate = async () => {
    if (!prompt.trim()) {
      setError('Please enter a prompt')
      return
    }

    setIsGenerating(true)
    setError(null)
    setVideoUrl(null)
    setJobId(null)

    try {
      const response = await fetch('/api/generate-video', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          prompt,
          options: {
            duration: 4,
            fps: 24,
            resolution: '1280x720',
          },
        }),
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.error || 'Failed to start video generation')
      }

      setJobId(data.data.job_id)
      // Start polling for status
      pollVideoStatus(data.data.job_id)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to start video generation')
      setIsGenerating(false)
    }
  }

  const pollVideoStatus = async (jobId: string) => {
    const pollInterval = setInterval(async () => {
      try {
        const response = await fetch(`/api/generate-video?job_id=${jobId}`)
        const data = await response.json()

        if (!response.ok) {
          throw new Error(data.error || 'Failed to check video status')
        }

        if (data.data.status === 'completed') {
          setVideoUrl(data.data.video_url)
          setIsGenerating(false)
          clearInterval(pollInterval)
        } else if (data.data.status === 'failed') {
          setError('Video generation failed')
          setIsGenerating(false)
          clearInterval(pollInterval)
        }
        // Continue polling if status is 'processing'
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to check video status')
        setIsGenerating(false)
        clearInterval(pollInterval)
      }
    }, 5000) // Poll every 5 seconds

    // Stop polling after 10 minutes
    setTimeout(() => {
      clearInterval(pollInterval)
      if (!videoUrl) {
        setError('Video generation timed out. Please try again.')
        setIsGenerating(false)
      }
    }, 600000)
  }

  const handleDownload = () => {
    if (videoUrl) {
      const link = document.createElement('a')
      link.href = videoUrl
      link.download = `dreambees-video-${Date.now()}.mp4`
      document.body.appendChild(link)
      link.click()
      document.body.removeChild(link)
    }
  }

  return (
    <ProtectedRoute>
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-blue-50 relative overflow-hidden">
      {/* Background decorative elements */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-purple-100/20 via-transparent to-transparent"></div>
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,_var(--tw-gradient-stops))] from-blue-100/20 via-transparent to-transparent"></div>
      
      <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 relative z-10">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Generate AI Videos
          </h1>
          <p className="text-lg text-gray-700 max-w-2xl mx-auto">
            Transform your text prompts into dynamic video content with our advanced AI video generation technology.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Input Section */}
          <Card>
            <CardHeader>
              <CardTitle>Describe Your Video</CardTitle>
              <CardDescription>
                Enter a detailed description of the video you want to create
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <label htmlFor="prompt" className="block text-sm font-medium text-gray-800 mb-2">
                  Video Prompt
                </label>
                <textarea
                  id="prompt"
                  value={prompt}
                  onChange={(e) => setPrompt(e.target.value)}
                  placeholder="A beautiful sunset over the ocean with waves gently crashing on the shore, time-lapse, cinematic..."
                  className="w-full h-32 px-3 py-2 border border-input/50 bg-background/80 backdrop-blur-sm rounded-lg focus:outline-none focus:ring-2 focus:ring-ring focus:border-transparent resize-none shadow-soft transition-all duration-200 focus:shadow-medium"
                />
              </div>

              <div className="grid grid-cols-3 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-800 mb-1">
                    Duration
                  </label>
                  <Input value="4s" readOnly />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-800 mb-1">
                    FPS
                  </label>
                  <Input value="24" readOnly />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-800 mb-1">
                    Resolution
                  </label>
                  <Input value="1280x720" readOnly />
                </div>
              </div>

              {error && (
                <div className="p-3 bg-red-50/80 backdrop-blur-sm border border-red-200/50 rounded-lg shadow-soft">
                  <p className="text-sm text-red-600">{error}</p>
                </div>
              )}

              {jobId && (
                <div className="p-3 bg-blue-50/80 backdrop-blur-sm border border-blue-200/50 rounded-lg shadow-soft">
                  <p className="text-sm text-blue-600">
                    Job ID: {jobId} - Video generation in progress...
                  </p>
                </div>
              )}

              <Button
                onClick={handleGenerate}
                disabled={isGenerating || !prompt.trim()}
                className="w-full bg-purple-600 hover:bg-purple-700"
              >
                {isGenerating ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Generating Video...
                  </>
                ) : (
                  'Generate Video'
                )}
              </Button>
            </CardContent>
          </Card>

          {/* Output Section */}
          <Card>
            <CardHeader>
              <CardTitle>Generated Video</CardTitle>
              <CardDescription>
                Your AI-generated video will appear here
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="aspect-video bg-gradient-to-br from-gray-50 to-gray-100 rounded-lg flex items-center justify-center border border-gray-200/50 shadow-soft">
                {isGenerating ? (
                  <div className="text-center">
                    <Loader2 className="h-12 w-12 animate-spin text-purple-600 mx-auto mb-4" />
                    <p className="text-gray-700">Creating your video...</p>
                    <p className="text-sm text-gray-600 mt-2">This may take a few minutes</p>
                  </div>
                ) : videoUrl ? (
                  <div className="relative w-full h-full">
                    <video
                      src={videoUrl}
                      controls
                      className="w-full h-full object-cover rounded-lg"
                    />
                    <div className="absolute top-2 right-2 flex gap-2">
                      <Button
                        size="sm"
                        variant="secondary"
                        onClick={handleDownload}
                        className="bg-white/95 backdrop-blur-sm hover:bg-white shadow-soft hover:shadow-medium"
                      >
                        <Download className="h-4 w-4" />
                      </Button>
                      <Button
                        size="sm"
                        variant="secondary"
                        onClick={() => setVideoUrl(null)}
                        className="bg-white/95 backdrop-blur-sm hover:bg-white shadow-soft hover:shadow-medium"
                      >
                        <RefreshCw className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                ) : (
                  <div className="text-center text-gray-500">
                    <Play className="h-12 w-12 mx-auto mb-4 text-gray-400" />
                    <p>No video generated yet</p>
                    <p className="text-sm">Enter a prompt and click generate</p>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Tips Section */}
        <Card className="mt-8">
          <CardHeader>
            <CardTitle>Video Generation Tips</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <h4 className="font-medium text-gray-900 mb-2">Good Video Prompts Include:</h4>
                <ul className="text-sm text-gray-700 space-y-1">
                  <li>• Movement and motion descriptions</li>
                  <li>• Camera movements (zoom, pan, etc.)</li>
                  <li>• Lighting changes or effects</li>
                  <li>• Scene transitions</li>
                  <li>• Cinematic quality keywords</li>
                </ul>
              </div>
              <div>
                <h4 className="font-medium text-gray-900 mb-2">Example Prompts:</h4>
                <ul className="text-sm text-gray-700 space-y-1">
                  <li>• &quot;Ocean waves crashing on rocks, time-lapse, cinematic&quot;</li>
                  <li>• &quot;Forest path with sunlight filtering through trees, camera moving forward&quot;</li>
                  <li>• &quot;City traffic at night, neon lights reflecting on wet streets&quot;</li>
                </ul>
              </div>
            </div>
          </CardContent>
        </Card>
      </main>
      </div>
    </ProtectedRoute>
  )
}
