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
    const supabase = await createServerSupabaseClient()
    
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

export async function getUser(): Promise<User | null> {
  try {
    const supabase = await createServerSupabaseClient()
    const { data: { user } } = await supabase.auth.getUser()
    return user
  } catch (error) {
    console.error('Error getting user:', error)
    return null
  }
}

export async function getSession(): Promise<Session | null> {
  try {
    const supabase = await createServerSupabaseClient()
    const { data: { session } } = await supabase.auth.getSession()
    return session
  } catch (error) {
    console.error('Error getting session:', error)
    return null
  }
}
