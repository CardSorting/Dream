'use client'

import { useState } from 'react'
import { ProtectedRoute } from '@/components/ProtectedRoute'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Loader2, Download, RefreshCw } from 'lucide-react'

export default function GeneratePage() {
  const [prompt, setPrompt] = useState('')
  const [isGenerating, setIsGenerating] = useState(false)
  const [generatedImage, setGeneratedImage] = useState<string | null>(null)
  const [error, setError] = useState<string | null>(null)

  const handleGenerate = async () => {
    if (!prompt.trim()) {
      setError('Please enter a prompt')
      return
    }

    setIsGenerating(true)
    setError(null)
    setGeneratedImage(null)

    try {
      const response = await fetch('/api/generate-image', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          prompt,
          options: {
            width: 1024,
            height: 1024,
            steps: 20,
            cfg: 7.5,
          },
        }),
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.error || 'Failed to generate image')
      }

      setGeneratedImage(data.data.image_url)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to generate image')
    } finally {
      setIsGenerating(false)
    }
  }

  const handleDownload = () => {
    if (generatedImage) {
      const link = document.createElement('a')
      link.href = generatedImage
      link.download = `dreambees-art-${Date.now()}.png`
      document.body.appendChild(link)
      link.click()
      document.body.removeChild(link)
    }
  }

  return (
    <ProtectedRoute>
    <div className="min-h-screen bg-gradient-nature relative overflow-hidden">
      {/* Background decorative elements */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-honey-gold/20 via-transparent to-transparent"></div>
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,_var(--tw-gradient-stops))] from-pollen-yellow/20 via-transparent to-transparent"></div>
      
      <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 relative z-10">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-bee-black mb-4">
            Generate AI Art
          </h1>
          <p className="text-lg text-bee-black-light max-w-2xl mx-auto">
            Create stunning AI-generated images with just a text prompt. 
            Let your imagination run wild!
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Input Section */}
          <Card className="hover:shadow-honeycomb animate-bee-hover">
            <CardHeader>
              <CardTitle>Describe Your Vision</CardTitle>
              <CardDescription>
                Enter a detailed description of the image you want to create
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <label htmlFor="prompt" className="block text-sm font-medium text-bee-black mb-2">
                  Image Prompt
                </label>
                <textarea
                  id="prompt"
                  value={prompt}
                  onChange={(e) => setPrompt(e.target.value)}
                  placeholder="A majestic dragon flying over a crystal lake at sunset, digital art, highly detailed..."
                  className="w-full h-32 px-bee-md py-2 border border-input/50 bg-background/80 backdrop-blur-sm rounded-bee-lg focus:outline-none focus:ring-2 focus:ring-ring focus:border-transparent resize-none shadow-soft animate-bee-hover focus:shadow-medium"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-bee-black mb-1">
                    Width
                  </label>
                  <Input value="1024" readOnly className="rounded-bee-md" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-bee-black mb-1">
                    Height
                  </label>
                  <Input value="1024" readOnly className="rounded-bee-md" />
                </div>
              </div>

              {error && (
                <div className="p-bee-md bg-red-50/80 backdrop-blur-sm border border-red-200/50 rounded-bee-lg shadow-soft">
                  <p className="text-sm text-red-600">{error}</p>
                </div>
              )}

              <Button
                onClick={handleGenerate}
                disabled={isGenerating || !prompt.trim()}
                className="w-full bg-gradient-honey hover:shadow-honeycomb animate-bee-bounce"
              >
                {isGenerating ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Generating...
                  </>
                ) : (
                  'Generate Image'
                )}
              </Button>
            </CardContent>
          </Card>

          {/* Output Section */}
          <Card className="hover:shadow-honeycomb animate-bee-hover">
            <CardHeader>
              <CardTitle>Generated Image</CardTitle>
              <CardDescription>
                Your AI-generated artwork will appear here
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="aspect-square bg-gradient-wings rounded-bee-lg flex items-center justify-center border border-wing-white-dark/50 shadow-soft">
                {isGenerating ? (
                  <div className="text-center">
                    <Loader2 className="h-12 w-12 animate-bee-loading text-honey-gold mx-auto mb-4" />
                    <p className="text-bee-black-light">Creating your masterpiece...</p>
                  </div>
                ) : generatedImage ? (
                  <div className="relative w-full h-full">
                    <img
                      src={generatedImage}
                      alt="Generated artwork"
                      className="w-full h-full object-cover rounded-bee-lg"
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
                        onClick={() => setGeneratedImage(null)}
                        className="bg-white/95 backdrop-blur-sm hover:bg-white shadow-soft hover:shadow-medium"
                      >
                        <RefreshCw className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                ) : (
                  <div className="text-center text-bee-black-light">
                    <p>No image generated yet</p>
                    <p className="text-sm">Enter a prompt and click generate</p>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Tips Section */}
        <Card className="mt-8 hover:shadow-honeycomb animate-bee-hover">
          <CardHeader>
            <CardTitle>Tips for Better Results</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <h4 className="font-medium text-bee-black mb-2">Good Prompts Include:</h4>
                <ul className="text-sm text-bee-black-light space-y-1">
                  <li>• Detailed descriptions of the subject</li>
                  <li>• Art style (digital art, oil painting, etc.)</li>
                  <li>• Lighting and mood (sunset, dramatic, etc.)</li>
                  <li>• Composition details</li>
                  <li>• Quality keywords (highly detailed, masterpiece)</li>
                </ul>
              </div>
              <div>
                <h4 className="font-medium text-bee-black mb-2">Example Prompts:</h4>
                <ul className="text-sm text-bee-black-light space-y-1">
                  <li>• &quot;A serene mountain landscape at dawn, digital art, highly detailed&quot;</li>
                  <li>• &quot;Portrait of a wise wizard, oil painting style, dramatic lighting&quot;</li>
                  <li>• &quot;Futuristic cityscape, cyberpunk aesthetic, neon lights&quot;</li>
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
