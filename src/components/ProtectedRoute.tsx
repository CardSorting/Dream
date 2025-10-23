import { redirect } from 'next/navigation'
import { getUser } from '@/lib/auth'

interface ProtectedRouteProps {
  children: React.ReactNode
  fallback?: React.ReactNode
}

export async function ProtectedRoute({ children, fallback }: ProtectedRouteProps) {
  const user = await getUser()

  if (!user) {
    redirect('/auth/login')
  }

  return <>{children}</>
}
