'use client'

import { createContext, useContext, useEffect, useState } from 'react'
import { User, Session } from '@supabase/supabase-js'
import { getSupabaseClient } from '@/lib/supabase'

interface AuthContextType {
  user: User | null
  session: Session | null
  loading: boolean
  error: string | null
  signUp: (email: string, password: string, metadata?: Record<string, unknown>) => Promise<{ error: Error | null }>
  signIn: (email: string, password: string) => Promise<{ error: Error | null }>
  signOut: () => Promise<{ error: Error | null }>
  resetPassword: (email: string) => Promise<{ error: Error | null }>
}

const AuthContext = createContext<AuthContextType>({
  user: null,
  session: null,
  loading: true,
  error: null,
  signUp: async () => ({ error: null }),
  signIn: async () => ({ error: null }),
  signOut: async () => ({ error: null }),
  resetPassword: async () => ({ error: null }),
})

export const useAuth = () => {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}

interface AuthProviderProps {
  children: React.ReactNode
  initialAuthState?: {
    user: User | null
    session: Session | null
    loading: boolean
    error: string | null
  }
}

export function AuthProvider({ children, initialAuthState }: AuthProviderProps) {
  const [user, setUser] = useState<User | null>(initialAuthState?.user ?? null)
  const [session, setSession] = useState<Session | null>(initialAuthState?.session ?? null)
  const [loading, setLoading] = useState(initialAuthState?.loading ?? true)
  const [error, setError] = useState<string | null>(initialAuthState?.error ?? null)

  useEffect(() => {
    let mounted = true
    let subscription: { unsubscribe: () => void } | null = null

    const initializeAuth = async () => {
      if (!mounted) return

      // If we have initial auth state from server, use it and set up client-side listening
      if (initialAuthState && !initialAuthState.loading) {
        if (mounted) {
          setLoading(false)
        }
      }

      try {
        const supabase = getSupabaseClient()
        
        // Listen for auth changes on the client side
        const authStateChangeResult = supabase.auth.onAuthStateChange((_event, session) => {
          if (mounted) {
            setSession(session)
            setUser(session?.user ?? null)
            setLoading(false)
            setError(null)
          }
        })

        subscription = authStateChangeResult?.data?.subscription
      } catch (err) {
        console.error('Error setting up auth state listener:', err)
        if (mounted) {
          const errorMessage = err instanceof Error ? err.message : 'Authentication service unavailable. Please check your configuration.'
          setError(errorMessage)
          setLoading(false)
        }
      }
    }

    // Initialize auth listener
    initializeAuth()

    return () => {
      mounted = false
      if (subscription && typeof subscription.unsubscribe === 'function') {
        try {
          subscription.unsubscribe()
        } catch (err) {
          console.error('Error unsubscribing from auth state change:', err)
        }
      }
    }
  }, [initialAuthState])

  const signUp = async (email: string, password: string, metadata?: Record<string, unknown>) => {
    try {
      const supabase = getSupabaseClient()
      const { error } = await supabase.auth.signUp({
        email,
        password,
        options: {
          data: metadata,
        },
      })
      return { error }
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Authentication service unavailable'
      return { error: new Error(errorMessage) }
    }
  }

  const signIn = async (email: string, password: string) => {
    try {
      const supabase = getSupabaseClient()
      const { error } = await supabase.auth.signInWithPassword({
        email,
        password,
      })
      return { error }
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Authentication service unavailable'
      return { error: new Error(errorMessage) }
    }
  }

  const signOut = async () => {
    try {
      const supabase = getSupabaseClient()
      const { error } = await supabase.auth.signOut()
      return { error }
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Authentication service unavailable'
      return { error: new Error(errorMessage) }
    }
  }

  const resetPassword = async (email: string) => {
    try {
      const supabase = getSupabaseClient()
      const { error } = await supabase.auth.resetPasswordForEmail(email, {
        redirectTo: typeof window !== 'undefined' ? `${window.location.origin}/auth/reset-password` : undefined,
      })
      return { error }
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Authentication service unavailable'
      return { error: new Error(errorMessage) }
    }
  }

  const value = {
    user,
    session,
    loading,
    error,
    signUp,
    signIn,
    signOut,
    resetPassword,
  }

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}
