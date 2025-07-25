import type { NavigationPage } from '@mikan/ui/navigation-panel'
import { NavigationPanel } from '@mikan/ui/navigation-panel'
import { Outlet, useRouter } from '@tanstack/react-router'
import { ArrowLeft } from 'lucide-react'
import { useEffect, useState } from 'react'

export function RootComponent() {
  const router = useRouter()
  const [showNavigation, setShowNavigation] = useState(false)
  const [currentPage, setCurrentPage] = useState<NavigationPage>('today')

  // Update currentPage state based on the current route
  useEffect(() => {
    const pathname = router.state.location.pathname
    switch (pathname) {
      case '/settings':
        setCurrentPage('settings')
        break
      case '/next':
        setCurrentPage('next')
        break
      case '/someday':
        setCurrentPage('someday')
        break
      default:
        setCurrentPage('today')
        break
    }
  }, [router.state.location.pathname])

  const getCurrentPageTitle = (): string => {
    const pathname = router.state.location.pathname
    switch (pathname) {
      case '/settings':
        return 'Settings'
      case '/next':
        return 'Next'
      case '/someday':
        return 'Someday'
      default:
        return 'Today'
    }
  }

  const handleNavigate = (page: NavigationPage) => {
    setCurrentPage(page)
    switch (page) {
      case 'today':
        router.navigate({ to: '/' })
        break
      case 'settings':
        router.navigate({ to: '/settings' })
        break
      case 'next':
        router.navigate({ to: '/next' })
        break
      case 'someday':
        router.navigate({ to: '/someday' })
        break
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
            {!isTaskDetail && (
              <button
                onClick={() => setShowNavigation(true)}
                className="flex flex-col gap-2 rounded-lg p-2 transition-colors hover:bg-gray-100"
              >
                <div className="h-3 w-3 rounded-full border-2 border-gray-300"></div>
                <div className="h-3 w-3 rounded-full border-2 border-gray-300"></div>
                <div className="h-3 w-3 rounded-full border-2 border-gray-300"></div>
              </button>
            )}
          </div>
        </div>

        {/* Page Content */}
        <Outlet />

        {/* Navigation Panel */}
        <NavigationPanel
          showNavigation={showNavigation}
          currentPage={currentPage}
          onNavigate={handleNavigate}
          onClose={() => setShowNavigation(false)}
        />
      </div>
    </div>
  )
}
