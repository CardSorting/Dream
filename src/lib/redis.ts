import Redis from 'ioredis'

const redis = new Redis(process.env.REDIS_URL!, {
  retryDelayOnFailover: 100,
  maxRetriesPerRequest: 3,
})

export default redis

// Redis utility functions
export const redisUtils = {
  async get(key: string) {
    try {
      const value = await redis.get(key)
      return value ? JSON.parse(value) : null
    } catch (error) {
      console.error('Redis GET error:', error)
      return null
    }
  },

  async set(key: string, value: any, ttl?: number) {
    try {
      const stringValue = JSON.stringify(value)
      if (ttl) {
        await redis.setex(key, ttl, stringValue)
      } else {
        await redis.set(key, stringValue)
      }
      return true
    } catch (error) {
      console.error('Redis SET error:', error)
      return false
    }
  },

  async del(key: string) {
    try {
      await redis.del(key)
      return true
    } catch (error) {
      console.error('Redis DEL error:', error)
      return false
    }
  },

  async exists(key: string) {
    try {
      return await redis.exists(key) === 1
    } catch (error) {
      console.error('Redis EXISTS error:', error)
      return false
    }
  }
}
