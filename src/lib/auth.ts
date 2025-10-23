import { createServerSupabaseClient } from './supabase'
import { User, Session } from '@supabase/supabase-js'

export interface AuthState {
  user: User | null
  session: Session | null
  loading: boolean
  error: string | null
}

export async function getServerAuthState(): Promise<AuthState> {
  try {
    const supabase = createServerSupabaseClient()
    
    const { data: { session }, error } = await supabase.auth.getSession()
    
    if (error) {
      console.error('Error getting session:', error)
      return {
        user: null,
        session: null,
        loading: false,
        error: 'Failed to initialize authentication'
      }
    }
    
    return {
      user: session?.user ?? null,
      session,
      loading: false,
      error: null
    }
  } catch (err) {
    console.error('Error initializing Supabase client:', err)
    return {
      user: null,
      session: null,
      loading: false,
      error: err instanceof Error ? err.message : 'Authentication service unavailable. Please check your configuration.'
    }
  }
}
