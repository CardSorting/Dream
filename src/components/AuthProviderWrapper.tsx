'use client'

import { AuthProvider, useAuth } from '@/contexts/AuthContext'
import { ConfigurationError } from './ConfigurationError'
import { User, Session } from '@supabase/supabase-js'

interface AuthProviderWrapperProps {
  children: React.ReactNode
  initialAuthState?: {
    user: User | null
    session: Session | null
    loading: boolean
    error: string | null
  }
}

function AuthContent({ children }: { children: React.ReactNode }) {
  const { error, loading } = useAuth()
  
  // Show error if there's a configuration issue
  if (error) {
    return <ConfigurationError error={error} />
  }
  
  // Show loading state while initializing
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading...</p>
        </div>
      </div>
    )
  }
  
  return <>{children}</>
}

export function AuthProviderWrapper({ children, initialAuthState }: AuthProviderWrapperProps) {
  return (
    <AuthProvider initialAuthState={initialAuthState}>
      <AuthContent>{children}</AuthContent>
    </AuthProvider>
  )
}
