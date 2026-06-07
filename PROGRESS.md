# CodeVault — Progress Tracker

## ✅ Done
- [x] Vite + React + TS project setup & configuration (Tailwind, PostCSS, Vite configs)
- [x] shadcn/ui initialized and 11 UI components added
- [x] Custom components.json, firebase.json, .firebaserc configurations
- [x] Firestore security rules created
- [x] Types definitions and Zod validation schemas written
- [x] Firebase service initializations completed
- [x] Auth Provider, custom useAuth hook, and ProtectedRoute layout written
- [x] custom useLists and useProblems hook written
- [x] LoginPage.tsx component
- [x] ListCard.tsx, ListGrid.tsx, CreateListDialog.tsx components
- [x] Dashboard.tsx page layout
- [x] ProblemRow.tsx, ProblemTable.tsx, AddProblemDialog.tsx components
- [x] ListPage.tsx page layout
- [x] CodeBlock.tsx component with PrismJS syntax highlight loader
- [x] SolutionEditor.tsx component with dynamic complexities support
- [x] ProblemModal.tsx details modal with solution tab switches and edit/view toggles
- [x] TypeScript compiler build check compilation (Phase 6)
- [x] Created walkthrough.md user guide
- [x] Reverted theme toggle system and light theme configurations following user request
- [x] Upgraded dashboard card borders to glowing cyan accent variables (border-accent/40)
- [x] Upgraded problem list table and row borders to cyan accent variables (border-accent/40 and border-accent/20)
- [x] Configured borders inside all dialogs, textareas, inputs, and the Navbar to use cyan accent configurations
- [x] Optimized Problem modal accessibility for mobile viewports (full-screen height, no close button collision)
- [x] Prevented auto-zoom on mobile inputs by using responsive font sizes
- [x] Allowed generic problem URLs (removed LeetCode domain validation restriction)
- [x] Added mobile vertical margins to problem modal link to prevent close button overlaps
- [x] Implemented custom DeleteConfirmDialog component replacing browser confirm alerts

## 🔄 In Progress
- None

## ⏳ Up Next
- None

## 🚧 Blocked
- None

## 📝 Notes
- The "+ NEW VAULT LIST" button in the dashboard header is now persistently visible, even when the vault list is empty, ensuring a consistent user experience.
- Customized root HTML document title to reflect the "CodeVault" product name.
- Upgraded the entire visual theme palette to use a higher-contrast dark slate-charcoal theme (e.g. `#121214` backgrounds, `#1a1a22` surfaces, `#333340` borders, `#a1a1aa` muted text) to ensure excellent readability in both low-light and daylight settings.
- Upgraded the default border of ListCard components to glowing cyan `border-accent/40` for distinct visual boundaries on top of dark surface backgrounds.
- Upgraded the borders of the ProblemTable container and row divider lines to cyan `border-accent/40` and `border-accent/20` for distinct outlines in list sections.
- Unified card, table, row, input field, textarea, and navbar border systems to use clean cyan accents.
- Added an explicit "Delete" column header to the problem list table and configured the trashcan icon to remain persistently visible (rather than revealing on hover).
- Reverted the light theme toggling controls, locking the entire application back to its premium dark slate-charcoal theme.
- Converted the ProblemDetails modal to full-screen on mobile devices (`max-h-screen border-0 rounded-none`), eliminating screen clipping and providing a spacious code editor on small screens.
- Avoided iOS viewport shifting/auto-zooming by raising input and textarea text size to `text-base` (with an fallback to `md:text-sm` on desktops).