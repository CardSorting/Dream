'use client'

import { useState } from 'react'
import { User } from '@supabase/supabase-js'
import { Button } from '@/components/ui/button'
import { User as UserIcon, Settings, LogOut } from 'lucide-react'
import Link from 'next/link'
import { signOutAction } from '@/lib/auth-actions'

interface UserMenuProps {
  user: User
}

export function UserMenu({ user }: UserMenuProps) {
  const [showUserMenu, setShowUserMenu] = useState(false)

  const handleSignOut = async () => {
    await signOutAction()
    setShowUserMenu(false)
  }

  return (
    <div className="relative">
      <Button
        variant="ghost"
        onClick={() => setShowUserMenu(!showUserMenu)}
        className="flex items-center space-x-2"
      >
        <div className="w-8 h-8 rounded-full bg-purple-600 flex items-center justify-center">
          <span className="text-white text-sm font-medium">
            {user.email?.charAt(0).toUpperCase()}
          </span>
        </div>
        <span className="hidden sm:block">
          {user.user_metadata?.full_name || user.email}
        </span>
      </Button>
      
      {showUserMenu && (
        <div className="absolute right-0 mt-2 w-48 bg-white/98 backdrop-blur-sm rounded-md shadow-lg border border-gray-200/50 py-1 z-50">
          <Link href="/profile">
            <div className="px-4 py-2 text-sm text-gray-800 hover:bg-gray-50 flex items-center space-x-2">
              <UserIcon className="h-4 w-4" />
              <span>Profile</span>
            </div>
          </Link>
          <Link href="/settings">
            <div className="px-4 py-2 text-sm text-gray-800 hover:bg-gray-50 flex items-center space-x-2">
              <Settings className="h-4 w-4" />
              <span>Settings</span>
            </div>
          </Link>
          <div className="border-t border-gray-200 my-1" />
          <button
            onClick={handleSignOut}
            className="w-full text-left px-4 py-2 text-sm text-gray-800 hover:bg-gray-50 flex items-center space-x-2"
          >
            <LogOut className="h-4 w-4" />
            <span>Sign Out</span>
          </button>
        </div>
      )}
    </div>
  )
}
