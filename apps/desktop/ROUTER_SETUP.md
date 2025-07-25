# @tanstack/router Setup

This desktop app now uses @tanstack/router for client-side routing instead of conditional rendering.

## Structure

- `src/renderer/src/routes/index.tsx` - Router configuration with all routes defined
- `src/renderer/src/routes/root.tsx` - Root layout component with common header
- `src/renderer/src/routes/today.tsx` - Today page with task management
- `src/renderer/src/routes/settings.tsx` - Settings page
- `src/renderer/src/routes/task-detail.tsx` - Task detail page with URL params

## Routes

- `/` - Today page (home)
- `/settings` - Settings page
- `/task/$taskId` - Task detail page

## Navigation

Navigation is handled through:

- Simple header buttons to switch between Today and Settings
- Direct router.navigate() calls
- Back button navigation with router.history.back()

## Benefits

- Proper URL handling for different pages
- Browser history support
- URL-based task detail pages
- Better separation of concerns
- Type-safe routing with TypeScript
- Simple and clean navigation without complex menus

## Development

- `pnpm dev` - Start development server
- `pnpm build` - Build for production
- `pnpm typecheck` - Type checking
