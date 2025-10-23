// RunPod API integration for video processing
export class RunPodClient {
  private apiKey: string
  private videoEndpoint: string

  constructor() {
    this.apiKey = process.env.RUNPOD_API_KEY!
    this.videoEndpoint = process.env.RUNPOD_VIDEO_ENDPOINT_ID!
  }

  async generateVideo(prompt: string, options: {
    duration?: number
    fps?: number
    resolution?: string
    seed?: number
  } = {}) {
    try {
      const payload = {
        input: {
          prompt,
          duration: options.duration || 4,
          fps: options.fps || 24,
          resolution: options.resolution || '1280x720',
          seed: options.seed || -1,
        }
      }

      const response = await fetch(this.videoEndpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${this.apiKey}`,
        },
        body: JSON.stringify(payload),
      })

      if (!response.ok) {
        throw new Error(`RunPod API error: ${response.statusText}`)
      }

      const result = await response.json()
      return result
    } catch (error) {
      console.error('RunPod video generation error:', error)
      throw error
    }
  }

  async getJobStatus(jobId: string) {
    try {
      const response = await fetch(`${this.videoEndpoint}/${jobId}`, {
        method: 'GET',
        headers: {
          'Authorization': `Bearer ${this.apiKey}`,
        },
      })

      if (!response.ok) {
        throw new Error(`RunPod job status error: ${response.statusText}`)
      }

      return await response.json()
    } catch (error) {
      console.error('RunPod job status error:', error)
      throw error
    }
  }

  async cancelJob(jobId: string) {
    try {
      const response = await fetch(`${this.videoEndpoint}/${jobId}/cancel`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${this.apiKey}`,
        },
      })

      if (!response.ok) {
        throw new Error(`RunPod job cancellation error: ${response.statusText}`)
      }

      return await response.json()
    } catch (error) {
      console.error('RunPod job cancellation error:', error)
      throw error
    }
  }
}

export const runpod = new RunPodClient()
