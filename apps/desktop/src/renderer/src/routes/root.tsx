import { Outlet, useRouter } from '@tanstack/react-router'
import { ArrowLeft, X } from 'lucide-react'

export function RootComponent() {
  const router = useRouter()

  const getCurrentPageTitle = (): string => {
    const pathname = router.state.location.pathname
    switch (pathname) {
      case '/settings':
        return 'Settings'
      default:
        return 'Today'
    }
  }

  const today = new Date()
  const formattedDate = `${(today.getMonth() + 1).toString().padStart(2, '0')}.${today.getDate().toString().padStart(2, '0')}.${today.getFullYear().toString().slice(-2)}`

  const isTaskDetail = router.state.location.pathname.startsWith('/task/')

  return (
    <div className="draggable min-h-screen bg-gray-50 px-8 py-16 font-[family-name:var(--font-geist-sans)]">
      <div className="not-draggable mx-auto max-w-2xl">
        {/* Header */}
        <div className="mb-12 flex items-center justify-between">
          {isTaskDetail ? (
            <button
              onClick={() => router.history.back()}
              className="flex items-center gap-2 text-blue-600 transition-colors hover:text-blue-800"
            >
              <ArrowLeft className="h-4 w-4" /> Back to tasks
            </button>
          ) : (
            <h1 className="text-2xl font-light text-gray-800">{getCurrentPageTitle()}</h1>
          )}
          <div className="flex items-center gap-4">
            <div className="flex flex-col gap-1">
              <h3 className="text-2xl font-light text-gray-600 italic">{formattedDate}</h3>
              <div className="h-[0.25px] w-full bg-gray-800" />
            </div>
            {!isTaskDetail && getCurrentPageTitle() === 'Today' && (
              <button
                onClick={() => router.navigate({ to: '/settings' })}
                className="flex flex-col gap-2 rounded-lg p-2 transition-colors hover:bg-gray-100"
              >
                <div className="h-3 w-3 rounded-full border-2 border-gray-300"></div>
                <div className="h-3 w-3 rounded-full border-2 border-gray-300"></div>
                <div className="h-3 w-3 rounded-full border-2 border-gray-300"></div>
              </button>
            )}
            {getCurrentPageTitle() === 'Settings' && (
              <button
                onClick={() => router.navigate({ to: '/' })}
                className="rounded-lg p-2 text-gray-600 transition-colors hover:bg-gray-100 hover:text-gray-800"
              >
                <X />
              </button>
            )}
          </div>
        </div>

        {/* Page Content */}
        <Outlet />
      </div>
    </div>
  )
}
