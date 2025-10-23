import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Palette, Video, User, CreditCard, LogOut, Settings } from 'lucide-react'
import { getUser } from '@/lib/auth'
import { signOutAction } from '@/lib/auth-actions'
import { UserMenu } from './UserMenu'

export async function ServerNavigation() {
  const user = await getUser()

  return (
    <nav className="border-b bg-white/95 backdrop-blur supports-backdrop-filter:bg-white/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            <Link href="/" className="flex items-center space-x-2">
              <Palette className="h-8 w-8 text-purple-600" />
              <span className="font-bold text-xl text-gray-900">DreamBees Art</span>
            </Link>
          </div>
          
          <div className="flex items-center space-x-4">
            {user && (
              <>
                <Link href="/generate">
                  <Button variant="ghost" className="flex items-center space-x-2">
                    <Palette className="h-4 w-4" />
                    <span>Generate Art</span>
                  </Button>
                </Link>
                
                <Link href="/video">
                  <Button variant="ghost" className="flex items-center space-x-2">
                    <Video className="h-4 w-4" />
                    <span>Create Video</span>
                  </Button>
                </Link>
                
                <Link href="/pricing">
                  <Button variant="ghost" className="flex items-center space-x-2">
                    <CreditCard className="h-4 w-4" />
                    <span>Pricing</span>
                  </Button>
                </Link>
              </>
            )}
            
            {user ? (
              <UserMenu user={user} />
            ) : (
              <div className="flex items-center space-x-2">
                <Link href="/auth/login">
                  <Button variant="ghost">
                    Sign In
                  </Button>
                </Link>
                <Link href="/auth/signup">
                  <Button className="bg-purple-600 hover:bg-purple-700">
                    Get Started
                  </Button>
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </nav>
  )
}
