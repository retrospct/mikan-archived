import { createRootRoute, createRoute, createRouter } from '@tanstack/react-router'
import { RootComponent } from './root'
import { SettingsPage } from './settings'
import { TaskDetailPage } from './task-detail'
import { TodayPage } from './today'

const rootRoute = createRootRoute({
  component: RootComponent
})

export const todayRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/',
  component: TodayPage
})

export const settingsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/settings',
  component: SettingsPage
})

export const taskDetailRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/task/$taskId',
  component: TaskDetailPage
})

const routeTree = rootRoute.addChildren([todayRoute, settingsRoute, taskDetailRoute])

export const router = createRouter({ routeTree })
