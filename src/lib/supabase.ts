import { createClient, SupabaseClient } from '@supabase/supabase-js'

// Lazy initialization for Supabase clients
let supabaseInstance: SupabaseClient | null = null
let supabaseAdminInstance: SupabaseClient | null = null

export const getSupabaseClient = (): SupabaseClient => {
  if (!supabaseInstance) {
    const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
    const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
    
    if (!supabaseUrl || !supabaseAnonKey) {
      const missingVars = []
      if (!supabaseUrl) missingVars.push('NEXT_PUBLIC_SUPABASE_URL')
      if (!supabaseAnonKey) missingVars.push('NEXT_PUBLIC_SUPABASE_ANON_KEY')
      
      const errorMessage = `Missing required environment variables: ${missingVars.join(', ')}. Please create a .env.local file with your Supabase configuration.`
      console.error(errorMessage)
      throw new Error(errorMessage)
    }
    
    try {
      supabaseInstance = createClient(supabaseUrl, supabaseAnonKey, {
        auth: {
          persistSession: true,
          autoRefreshToken: true,
          detectSessionInUrl: true
        }
      })
    } catch (error) {
      const errorMessage = `Failed to create Supabase client: ${error instanceof Error ? error.message : 'Unknown error'}`
      console.error(errorMessage)
      throw new Error(errorMessage)
    }
  }
  return supabaseInstance
}

// Server-side Supabase client with cookie handling
export const createServerSupabaseClient = (): SupabaseClient => {
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
  const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
  
  if (!supabaseUrl || !supabaseAnonKey) {
    const missingVars = []
    if (!supabaseUrl) missingVars.push('NEXT_PUBLIC_SUPABASE_URL')
    if (!supabaseAnonKey) missingVars.push('NEXT_PUBLIC_SUPABASE_ANON_KEY')
    
    throw new Error(`Missing required environment variables: ${missingVars.join(', ')}. Please create a .env.local file with your Supabase configuration.`)
  }
  
  return createClient(supabaseUrl, supabaseAnonKey, {
    auth: {
      persistSession: false,
      autoRefreshToken: false,
      detectSessionInUrl: false
    }
  })
}

export const getSupabaseAdminClient = (): SupabaseClient => {
  if (!supabaseAdminInstance) {
    const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
    const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY
    
    if (!supabaseUrl || !serviceRoleKey) {
      const missingVars = []
      if (!supabaseUrl) missingVars.push('NEXT_PUBLIC_SUPABASE_URL')
      if (!serviceRoleKey) missingVars.push('SUPABASE_SERVICE_ROLE_KEY')
      
      throw new Error(`Missing required environment variables: ${missingVars.join(', ')}. Please create a .env.local file with your Supabase configuration.`)
    }
    
    try {
      supabaseAdminInstance = createClient(supabaseUrl, serviceRoleKey, {
        auth: {
          autoRefreshToken: false,
          persistSession: false
        }
      })
    } catch (error) {
      throw new Error(`Failed to create Supabase admin client: ${error instanceof Error ? error.message : 'Unknown error'}`)
    }
  }
  return supabaseAdminInstance
}

// Note: Use getSupabaseClient() and getSupabaseAdminClient() instead of direct exports
// to avoid build-time initialization issues
