// ComfyUI API integration
export class ComfyUIClient {
  private baseUrl: string

  constructor() {
    this.baseUrl = process.env.COMFYUI_ENDPOINT!
  }

  async generateImage(prompt: string, options: {
    width?: number
    height?: number
    steps?: number
    cfg?: number
    seed?: number
  } = {}) {
    try {
      const payload = {
        prompt,
        width: options.width || 1024,
        height: options.height || 1024,
        steps: options.steps || 20,
        cfg: options.cfg || 7.5,
        seed: options.seed || -1,
      }

      const response = await fetch(`${this.baseUrl}/api/generate`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload),
      })

      if (!response.ok) {
        throw new Error(`ComfyUI API error: ${response.statusText}`)
      }

      const result = await response.json()
      return result
    } catch (error) {
      console.error('ComfyUI generation error:', error)
      throw error
    }
  }

  async getQueueStatus() {
    try {
      const response = await fetch(`${this.baseUrl}/api/queue`)
      
      if (!response.ok) {
        throw new Error(`ComfyUI queue status error: ${response.statusText}`)
      }

      return await response.json()
    } catch (error) {
      console.error('ComfyUI queue status error:', error)
      throw error
    }
  }

  async getHistory() {
    try {
      const response = await fetch(`${this.baseUrl}/api/history`)
      
      if (!response.ok) {
        throw new Error(`ComfyUI history error: ${response.statusText}`)
      }

      return await response.json()
    } catch (error) {
      console.error('ComfyUI history error:', error)
      throw error
    }
  }
}

export const comfyUI = new ComfyUIClient()
