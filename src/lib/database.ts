import { getSupabaseClient, getSupabaseAdminClient } from './supabase'
import type { Database } from './types/supabase'

type Tables = Database['public']['Tables']
type User = Tables['users']['Row']
// type Generation = Tables['generations']['Row']
// type Subscription = Tables['subscriptions']['Row']
// type UsageTracking = Tables['usage_tracking']['Row']

export interface UserStats {
  imagesGenerated: number
  videosGenerated: number
  subscriptionStatus: string
  subscriptionPlan: string
  totalCreditsUsed: number
  imageLimit: number
  videoLimit: number
  creditLimit: number
}

export interface RecentGeneration {
  id: string
  type: 'image' | 'video'
  prompt: string
  status: string
  result_url: string | null
  created_at: string
  completed_at: string | null
}

export class DatabaseService {
  // User operations
  static async getUserProfile(userId: string): Promise<User | null> {
    const supabase = getSupabaseClient()
    const { data, error } = await supabase
      .from('users')
      .select('*')
      .eq('id', userId)
      .single()

    if (error) {
      console.error('Error fetching user profile:', error)
      return null
    }

    return data
  }

  static async updateUserProfile(userId: string, updates: Partial<User>): Promise<boolean> {
    const supabase = getSupabaseClient()
    const { error } = await supabase
      .from('users')
      .update(updates)
      .eq('id', userId)

    if (error) {
      console.error('Error updating user profile:', error)
      return false
    }

    return true
  }

  // User stats operations
  static async getUserStats(userId: string): Promise<UserStats | null> {
    try {
      // Get user profile
      const user = await this.getUserProfile(userId)
      if (!user) return null

      // Get current usage period
      const supabase = getSupabaseClient()
      const { data: usageData, error: usageError } = await supabase
        .rpc('get_current_usage_period', { user_uuid: userId })

      if (usageError) {
        console.error('Error fetching usage data:', usageError)
        return null
      }

      const usage = usageData?.[0] || {
        images_generated: 0,
        videos_generated: 0,
        total_credits_used: 0,
        image_limit: 5,
        video_limit: 0,
        credit_limit: 5
      }

      return {
        imagesGenerated: usage.images_generated || 0,
        videosGenerated: usage.videos_generated || 0,
        subscriptionStatus: user.subscription_status || 'free',
        subscriptionPlan: user.subscription_plan || 'free',
        totalCreditsUsed: usage.total_credits_used || 0,
        imageLimit: usage.image_limit || 5,
        videoLimit: usage.video_limit || 0,
        creditLimit: usage.credit_limit || 5
      }
    } catch (error) {
      console.error('Error fetching user stats:', error)
      return null
    }
  }

  // Generation operations
  static async createGeneration(generation: {
    user_id: string
    type: 'image' | 'video'
    prompt: string
    options?: Record<string, unknown>
    job_id?: string
  }): Promise<string | null> {
    const supabase = getSupabaseClient()
    const { data, error } = await supabase
      .from('generations')
      .insert(generation)
      .select('id')
      .single()

    if (error) {
      console.error('Error creating generation:', error)
      return null
    }

    return data.id
  }

  static async updateGeneration(
    generationId: string,
    updates: {
      status?: string
      result_url?: string
      error_message?: string
      processing_time_ms?: number
      completed_at?: string
      image_width?: number
      image_height?: number
      image_format?: string
      video_duration_seconds?: number
    }
  ): Promise<boolean> {
    const supabase = getSupabaseClient()
    const { error } = await supabase
      .from('generations')
      .update(updates)
      .eq('id', generationId)

    if (error) {
      console.error('Error updating generation:', error)
      return false
    }

    return true
  }

  static async getRecentGenerations(userId: string, limit: number = 10): Promise<RecentGeneration[]> {
    const supabase = getSupabaseClient()
    const { data, error } = await supabase
      .from('generations')
      .select('id, type, prompt, status, result_url, created_at, completed_at')
      .eq('user_id', userId)
      .order('created_at', { ascending: false })
      .limit(limit)

    if (error) {
      console.error('Error fetching recent generations:', error)
      return []
    }

    return data || []
  }

  // Usage tracking operations
  static async canUserGenerateContent(userId: string, contentType: 'image' | 'video'): Promise<boolean> {
    const supabase = getSupabaseClient()
    const { data, error } = await supabase
      .rpc('can_user_generate_content', {
        user_uuid: userId,
        content_type: contentType
      })

    if (error) {
      console.error('Error checking generation limits:', error)
      return false
    }

    return data || false
  }

  static async incrementUsageCounter(
    userId: string,
    contentType: 'image' | 'video',
    creditsUsed: number = 1
  ): Promise<boolean> {
    const supabase = getSupabaseClient()
    const { error } = await supabase
      .rpc('increment_usage_counter', {
        user_uuid: userId,
        content_type: contentType,
        credits_used: creditsUsed
      })

    if (error) {
      console.error('Error incrementing usage counter:', error)
      return false
    }

    return true
  }

  // Subscription operations
  static async createSubscription(subscription: {
    user_id: string
    stripe_subscription_id: string
    stripe_customer_id: string
    stripe_price_id: string
    plan_name: string
    status: string
    current_period_start: string
    current_period_end: string
    trial_start?: string
    trial_end?: string
    metadata?: Record<string, unknown>
  }): Promise<boolean> {
    const supabaseAdmin = getSupabaseAdminClient()
    const { error } = await supabaseAdmin
      .from('subscriptions')
      .insert(subscription)

    if (error) {
      console.error('Error creating subscription:', error)
      return false
    }

    return true
  }

  static async updateSubscription(
    stripeSubscriptionId: string,
    updates: {
      status?: string
      current_period_start?: string
      current_period_end?: string
      cancel_at_period_end?: boolean
      canceled_at?: string
      metadata?: Record<string, unknown>
    }
  ): Promise<boolean> {
    const supabaseAdmin = getSupabaseAdminClient()
    const { error } = await supabaseAdmin
      .from('subscriptions')
      .update(updates)
      .eq('stripe_subscription_id', stripeSubscriptionId)

    if (error) {
      console.error('Error updating subscription:', error)
      return false
    }

    return true
  }

  static async updateUserSubscription(
    userId: string,
    updates: {
      subscription_status?: string
      subscription_plan?: string
      stripe_customer_id?: string
      stripe_subscription_id?: string
      subscription_start_date?: string
      subscription_end_date?: string
      trial_end_date?: string
    }
  ): Promise<boolean> {
    const supabaseAdmin = getSupabaseAdminClient()
    const { error } = await supabaseAdmin
      .from('users')
      .update(updates)
      .eq('id', userId)

    if (error) {
      console.error('Error updating user subscription:', error)
      return false
    }

    return true
  }

  // Plan limits mapping
  static getPlanLimits(planName: string): { imageLimit: number; videoLimit: number; creditLimit: number } {
    const limits = {
      free: { imageLimit: 5, videoLimit: 0, creditLimit: 5 },
      basic: { imageLimit: 100, videoLimit: 1, creditLimit: 100 },
      premium: { imageLimit: 500, videoLimit: 5, creditLimit: 500 },
      pro: { imageLimit: 2000, videoLimit: 20, creditLimit: 2000 },
      unlimited: { imageLimit: 999999, videoLimit: 999999, creditLimit: 999999 }
    }

    return limits[planName.toLowerCase() as keyof typeof limits] || limits.free
  }
}
