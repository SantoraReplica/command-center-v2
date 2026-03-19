# DESIGN_AUDIT Fixes Build Log
**Project:** Command Center v2  
**Started:** 2026-03-19 12:59 GMT+7  
**Status:** IN PROGRESS

## Plan

### Fix 1: Drag-Drop Sync-Back
- [ ] Install sonner for toast notifications
- [ ] Update `/api/cards/[id]/move/route.ts` to sync with Notion
- [ ] Update `Board.tsx` with error handling and revert on failure
- [ ] Add visual feedback (already partially in Card.tsx)

### Fix 2: New Task Modal  
- [ ] Create `NewTaskModal.tsx` component
- [ ] Create `/api/tasks/create/route.ts` API route
- [ ] Add `createTask` function to `notion.ts`
- [ ] Update `page.tsx` with button and modal integration
- [ ] Add Toaster to layout.tsx

## Progress Log

**12:59** - Read spec and explored codebase. Found project at `/root/.openclaw/workspace/command-center-v2/`

**13:00** - Current state analysis:
- Board.tsx has drag-drop with local state update + API call
- Move API only updates SQLite, NOT Notion
- No error handling or revert on failure
- No "New Task" functionality exists

**13:01** - Installing sonner for toast notifications

**13:02** - Fix 1: Updated `/api/cards/[id]/move/route.ts` to sync with Notion
- Added COLUMN_TO_STATUS mapping
- Updates Notion via updatePage() after SQLite update
- Added error handling

**13:03** - Fix 1: Updated Board.tsx with:
- Error handling with toast notifications
- Revert on failure (stores original state)
- Loading toast during API call
- Drag state tracking (draggingCardId, dragOverColumn)
- Passes drag states to Column for visual feedback

**13:04** - Fix 1: Updated Column.tsx with:
- Blue highlight when dragging over (isDragOver prop)
- Light blue background when isDraggingOver (snapshot)
- Enhanced drop zone visuals with "Drop here" text

**13:05** - Added Toaster to layout.tsx (bottom-right position)

**13:06** - Fix 2: Created NewTaskModal.tsx with:
- Form fields: Title (required), Description, Status, Priority, Owner, Estimated Hours
- Form validation
- Loading state with spinner
- Error handling with toast

**13:07** - Fix 2: Created `/api/tasks/create/route.ts` with Notion integration

**13:08** - Updated page.tsx to be client component with:
- New Task button in header
- Modal integration
- API-based card fetching

**13:09** - Created `/api/cards/route.ts` for fetching cards

**13:12** - Build successful! The 401 Notion error is expected since env vars aren't set in build environment.

**13:13** - Deploying to Vercel

