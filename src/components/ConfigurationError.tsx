'use client'

interface ConfigurationErrorProps {
  error: string
}

export function ConfigurationError({ error }: ConfigurationErrorProps) {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="max-w-md w-full bg-white shadow-lg rounded-lg p-6">
        <div className="flex items-center mb-4">
          <div className="shrink-0">
            <svg className="h-8 w-8 text-red-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L3.732 16.5c-.77.833.192 2.5 1.732 2.5z" />
            </svg>
          </div>
          <div className="ml-3">
            <h3 className="text-lg font-medium text-gray-900">Configuration Error</h3>
          </div>
        </div>
        <div className="mb-4">
          <p className="text-sm text-gray-600">{error}</p>
        </div>
        <div className="bg-yellow-50 border border-yellow-200 rounded-md p-4">
          <div className="flex">
            <div className="shrink-0">
              <svg className="h-5 w-5 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
              </svg>
            </div>
            <div className="ml-3">
              <h4 className="text-sm font-medium text-yellow-800">Setup Required</h4>
              <div className="mt-2 text-sm text-yellow-700">
                <p>To fix this issue, you need to:</p>
                <ol className="list-decimal list-inside mt-2 space-y-1">
                  <li>Create a <code className="bg-yellow-100 px-1 rounded">.env.local</code> file in your project root</li>
                  <li>Add your Supabase project URL and API keys</li>
                  <li>Restart your development server</li>
                </ol>
                <p className="mt-2">
                  <strong>Required variables:</strong>
                </p>
                <ul className="list-disc list-inside mt-1 space-y-1">
                  <li><code className="bg-yellow-100 px-1 rounded">NEXT_PUBLIC_SUPABASE_URL</code></li>
                  <li><code className="bg-yellow-100 px-1 rounded">NEXT_PUBLIC_SUPABASE_ANON_KEY</code></li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
