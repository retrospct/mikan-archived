import { createRootRoute, createRoute, createRouter } from '@tanstack/react-router'
import { NextPage } from './next'
import { RootComponent } from './root'
import { SettingsPage } from './settings'
import { SomedayPage } from './someday'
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

export const nextRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/next',
  component: NextPage
})

export const somedayRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/someday',
  component: SomedayPage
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

const routeTree = rootRoute.addChildren([
  todayRoute,
  nextRoute,
  somedayRoute,
  settingsRoute,
  taskDetailRoute
])

export const router = createRouter({ routeTree })
