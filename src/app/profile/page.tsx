'use client'

import { Navigation } from '@/components/navigation'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { useAuth } from '@/contexts/AuthContext'
import { User, Mail, Calendar, Palette, Video, CreditCard } from 'lucide-react'
import { useEffect, useState, useCallback } from 'react'
import { DatabaseService, type UserStats, type RecentGeneration } from '@/lib/database'

export default function ProfilePage() {
  const { user } = useAuth()
  const [userStats, setUserStats] = useState<UserStats | null>(null)
  const [recentGenerations, setRecentGenerations] = useState<RecentGeneration[]>([])
  const [loading, setLoading] = useState(true)

  const fetchUserStats = useCallback(async () => {
    if (!user?.id) return

    try {
      setLoading(true)
      const stats = await DatabaseService.getUserStats(user.id)
      setUserStats(stats)

      const recent = await DatabaseService.getRecentGenerations(user.id, 5)
      setRecentGenerations(recent)
    } catch (error) {
      console.error('Error fetching user stats:', error)
    } finally {
      setLoading(false)
    }
  }, [user?.id])

  useEffect(() => {
    if (user) {
      // Fetch user stats from Supabase
      fetchUserStats()
    }
  }, [user, fetchUserStats])

  if (!user) {
    return (
      <div className="min-h-screen bg-linear-to-br from-purple-50 via-white to-blue-50">
        <Navigation />
        <div className="flex items-center justify-center h-96">
          <div className="text-center">
            <h1 className="text-2xl font-bold text-gray-900 mb-4">Please sign in</h1>
            <p className="text-gray-600">You need to be signed in to view your profile.</p>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-linear-to-br from-purple-50 via-white to-blue-50">
      <Navigation />
      
      <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Profile</h1>
          <p className="text-gray-600">Manage your account and view your activity</p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* User Info Card */}
          <div className="lg:col-span-1">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <User className="h-5 w-5" />
                  <span>Account Information</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center space-x-3">
                  <div className="w-12 h-12 rounded-full bg-purple-600 flex items-center justify-center">
                    <span className="text-white text-lg font-medium">
                      {user.email?.charAt(0).toUpperCase()}
                    </span>
                  </div>
                  <div>
                    <h3 className="font-medium text-gray-900">
                      {user.user_metadata?.full_name || 'User'}
                    </h3>
                    <p className="text-sm text-gray-600">{user.email}</p>
                  </div>
                </div>

                <div className="space-y-2">
                  <div className="flex items-center space-x-2 text-sm">
                    <Mail className="h-4 w-4 text-gray-400" />
                    <span className="text-gray-600">
                      {user.email_confirmed_at ? 'Email verified' : 'Email not verified'}
                    </span>
                  </div>
                  <div className="flex items-center space-x-2 text-sm">
                    <Calendar className="h-4 w-4 text-gray-400" />
                    <span className="text-gray-600">
                      Joined {new Date(user.created_at).toLocaleDateString()}
                    </span>
                  </div>
                </div>

                <Button className="w-full" variant="outline">
                  Edit Profile
                </Button>
              </CardContent>
            </Card>
          </div>

          {/* Stats and Activity */}
          <div className="lg:col-span-2 space-y-6">
            {/* Stats Cards */}
            <div className="grid md:grid-cols-3 gap-4">
              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 rounded-lg bg-purple-100 flex items-center justify-center">
                      <Palette className="h-5 w-5 text-purple-600" />
                    </div>
                    <div>
                      <p className="text-2xl font-bold text-gray-900">
                        {loading ? '...' : userStats?.imagesGenerated || 0}
                      </p>
                      <p className="text-sm text-gray-600">
                        Images Generated
                        {userStats && (
                          <span className="text-xs text-gray-500 ml-1">
                            ({userStats.imagesGenerated}/{userStats.imageLimit})
                          </span>
                        )}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 rounded-lg bg-blue-100 flex items-center justify-center">
                      <Video className="h-5 w-5 text-blue-600" />
                    </div>
                    <div>
                      <p className="text-2xl font-bold text-gray-900">
                        {loading ? '...' : userStats?.videosGenerated || 0}
                      </p>
                      <p className="text-sm text-gray-600">
                        Videos Generated
                        {userStats && (
                          <span className="text-xs text-gray-500 ml-1">
                            ({userStats.videosGenerated}/{userStats.videoLimit})
                          </span>
                        )}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 rounded-lg bg-green-100 flex items-center justify-center">
                      <CreditCard className="h-5 w-5 text-green-600" />
                    </div>
                    <div>
                      <p className="text-lg font-bold text-gray-900">
                        {loading ? '...' : userStats?.subscriptionPlan || 'Free'}
                      </p>
                      <p className="text-sm text-gray-600">Subscription</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Recent Activity */}
            <Card>
              <CardHeader>
                <CardTitle>Recent Activity</CardTitle>
                <CardDescription>
                  Your recent AI generation activity
                </CardDescription>
              </CardHeader>
              <CardContent>
                {loading ? (
                  <div className="space-y-4">
                    {[1, 2, 3].map((i) => (
                      <div key={i} className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg animate-pulse">
                        <div className="w-5 h-5 bg-gray-300 rounded"></div>
                        <div className="flex-1">
                          <div className="h-4 bg-gray-300 rounded w-32 mb-2"></div>
                          <div className="h-3 bg-gray-300 rounded w-48"></div>
                        </div>
                        <div className="h-3 bg-gray-300 rounded w-16"></div>
                      </div>
                    ))}
                  </div>
                ) : recentGenerations.length > 0 ? (
                  <div className="space-y-4">
                    {recentGenerations.map((generation) => (
                      <div key={generation.id} className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
                        {generation.type === 'image' ? (
                          <Palette className="h-5 w-5 text-purple-600" />
                        ) : (
                          <Video className="h-5 w-5 text-blue-600" />
                        )}
                        <div className="flex-1">
                          <p className="font-medium text-gray-900">
                            Generated {generation.type === 'image' ? 'Image' : 'Video'}
                            <span className={`ml-2 px-2 py-1 text-xs rounded-full ${
                              generation.status === 'completed' ? 'bg-green-100 text-green-800' :
                              generation.status === 'processing' ? 'bg-yellow-100 text-yellow-800' :
                              generation.status === 'failed' ? 'bg-red-100 text-red-800' :
                              'bg-gray-100 text-gray-800'
                            }`}>
                              {generation.status}
                            </span>
                          </p>
                          <p className="text-sm text-gray-600">&ldquo;{generation.prompt}&rdquo;</p>
                        </div>
                        <span className="text-sm text-gray-500">
                          {new Date(generation.created_at).toLocaleDateString()}
                        </span>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-8">
                    <Palette className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                    <p className="text-gray-600">No generations yet</p>
                    <p className="text-sm text-gray-500">Start creating amazing AI art!</p>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Subscription Management */}
            <Card>
              <CardHeader>
                <CardTitle>Subscription</CardTitle>
                <CardDescription>
                  Manage your subscription and billing
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium text-gray-900">
                      Current Plan: {loading ? '...' : userStats?.subscriptionPlan || 'Free'}
                    </p>
                    <p className="text-sm text-gray-600">
                      Status: {loading ? '...' : (
                        userStats?.subscriptionStatus === 'active' ? 'Active' : 
                        userStats?.subscriptionStatus === 'trialing' ? 'Trial' :
                        userStats?.subscriptionStatus === 'past_due' ? 'Past Due' :
                        userStats?.subscriptionStatus === 'canceled' ? 'Canceled' :
                        'Inactive'
                      )}
                    </p>
                    {userStats && userStats.subscriptionStatus !== 'free' && (
                      <p className="text-xs text-gray-500 mt-1">
                        Credits used: {userStats.totalCreditsUsed}/{userStats.creditLimit}
                      </p>
                    )}
                  </div>
                  <div className="flex space-x-2">
                    {userStats?.subscriptionStatus === 'active' ? (
                      <Button variant="outline">
                        Manage Billing
                      </Button>
                    ) : (
                      <Button onClick={() => window.location.href = '/pricing'}>
                        {userStats?.subscriptionStatus === 'free' ? 'Upgrade Plan' : 'Reactivate'}
                      </Button>
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  )
}
