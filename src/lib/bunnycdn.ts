// BunnyCDN integration for media storage and delivery
export class BunnyCDNClient {
  private apiKey: string
  private storageZone: string
  private region: string
  private pullZone: string
  private customDomain: string

  constructor() {
    this.apiKey = process.env.BUNNYCDN_API_KEY!
    this.storageZone = process.env.BUNNYCDN_STORAGE_ZONE!
    this.region = process.env.BUNNYCDN_REGION!
    this.pullZone = process.env.BUNNYCDN_PULL_ZONE!
    this.customDomain = process.env.BUNNYCDN_CUSTOM_DOMAIN!
  }

  getStorageUrl() {
    return `https://storage.bunnycdn.com/${this.storageZone}`
  }

  getDeliveryUrl(path: string = '') {
    return `https://${this.customDomain}/${path}`
  }

  async uploadFile(file: File, path: string): Promise<string> {
    try {
      const uploadUrl = `${this.getStorageUrl()}/${path}`
      
      const response = await fetch(uploadUrl, {
        method: 'PUT',
        headers: {
          'AccessKey': this.apiKey,
          'Content-Type': file.type,
        },
        body: file,
      })

      if (!response.ok) {
        throw new Error(`BunnyCDN upload error: ${response.statusText}`)
      }

      // Return the public URL
      return this.getDeliveryUrl(path)
    } catch (error) {
      console.error('BunnyCDN upload error:', error)
      throw error
    }
  }

  async uploadFromBuffer(buffer: Buffer, path: string, contentType: string): Promise<string> {
    try {
      const uploadUrl = `${this.getStorageUrl()}/${path}`
      
      // Convert Buffer to ArrayBuffer for fetch body
      const arrayBuffer = new ArrayBuffer(buffer.length)
      const uint8Array = new Uint8Array(arrayBuffer)
      uint8Array.set(buffer)
      
      const response = await fetch(uploadUrl, {
        method: 'PUT',
        headers: {
          'AccessKey': this.apiKey,
          'Content-Type': contentType,
        },
        body: arrayBuffer,
      })

      if (!response.ok) {
        throw new Error(`BunnyCDN upload error: ${response.statusText}`)
      }

      return this.getDeliveryUrl(path)
    } catch (error) {
      console.error('BunnyCDN upload error:', error)
      throw error
    }
  }

  async deleteFile(path: string): Promise<boolean> {
    try {
      const deleteUrl = `${this.getStorageUrl()}/${path}`
      
      const response = await fetch(deleteUrl, {
        method: 'DELETE',
        headers: {
          'AccessKey': this.apiKey,
        },
      })

      return response.ok
    } catch (error) {
      console.error('BunnyCDN delete error:', error)
      return false
    }
  }

  async listFiles(path: string = ''): Promise<unknown[]> {
    try {
      const listUrl = `${this.getStorageUrl()}/${path}`
      
      const response = await fetch(listUrl, {
        method: 'GET',
        headers: {
          'AccessKey': this.apiKey,
        },
      })

      if (!response.ok) {
        throw new Error(`BunnyCDN list error: ${response.statusText}`)
      }

      return await response.json()
    } catch (error) {
      console.error('BunnyCDN list error:', error)
      return []
    }
  }
}

export const bunnyCDN = new BunnyCDNClient()
