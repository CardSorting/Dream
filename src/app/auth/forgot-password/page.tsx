import { ForgotPasswordForm } from '@/components/auth/ForgotPasswordForm'
import { Palette } from 'lucide-react'

export default function ForgotPasswordPage() {
  return (
    <div className="min-h-screen bg-linear-to-br from-purple-50 via-white to-blue-50 flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <div className="flex justify-center mb-4">
            <div className="w-12 h-12 bg-purple-600 rounded-lg flex items-center justify-center">
              <Palette className="h-6 w-6 text-white" />
            </div>
          </div>
          <h1 className="text-2xl font-bold text-gray-900">DreamBees Art</h1>
          <p className="text-gray-600 mt-2">Reset your password to continue creating</p>
        </div>
        
        <ForgotPasswordForm />
      </div>
    </div>
  )
}
