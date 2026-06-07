# CodeVault — Decisions Log

| Date | Decision | Reason |
| --- | --- | --- |
| 2026-06-07 | Custom `components.json` setup | Avoid interactive prompt hangs during shadcn CLI execution. |
| 2026-06-07 | Tailwind CSS v3 via ESM plugins | Compatibility with typography plugin in ESM-only Vite environment. |
| 2026-06-07 | Zod + React Hook Form | Strict form validaton for List and Problem schemas. |
| 2026-06-07 | Persistent Header Button in Dashboard | Allow list creation from both header and empty state for cleaner UX. |
| 2026-06-07 | High Contrast Dark Theme Mappings | Elevated grey values (charcoals, distinct borders) to guarantee daylight visibility and readability. |
| 2026-06-07 | HTML Document Title renaming | Customized root HTML title to reflect "CodeVault" product name. |
| 2026-06-07 | Visible ListCard Boundaries | Used a lighter border-color (#444450) by default to clearly delineate list cards on dark background. |
| 2026-06-07 | Visible ProblemTable Boundaries & Actions Header | Set table container and row borders to #444450 and added 'Delete' header column. |
| 2026-06-07 | Persistent Trashcan Button | Removed opacity-hover classes on table delete button to keep it persistently visible. |
| 2026-06-07 | Theme-Responsive CSS Custom Properties | Re-bound hardcoded color hex values to CSS variables inside tailwind config, enabling switchable light mode. |
| 2026-06-07 | Custom Light Theme Slate Palette | Implemented a high-contrast Slate/Blue light theme with Slate-50 background, Sky-600 accent, and text remapping utility overrides. |
| 2026-06-07 | Full-screen Mobile Modal Layout | Switched DialogContent from fixed centering to full screen layout on mobile devices (`w-full h-full rounded-none border-0`) to optimize code editing workspace accessibility. |
| 2026-06-07 | Safari Mobile Font Auto-zoom Prevention | Upgraded form field sizes to `text-base md:text-sm` in SolutionEditor to bypass iOS auto-zoom accessibility issues. |
| 2026-06-07 | Persistent Tomorrow-Night Theme for Code Blocks | Forced CodeBlock component background and text elements to stay dark in both themes so Prism highlighting remains perfectly readable. |
| 2026-06-07 | Reverted Light Theme Toggle | Reverted theme toggle system and returned application to dark theme only following user request. |
| 2026-06-07 | Restored High-Visibility Component Borders | Set card and table boundaries to static border-[#444450] to make them clearly visible on dark background. |
| 2026-06-07 | Generic External Problem Platform Support | Removed leetcode.com domain refinement check in problemSchema to support link sharing for any coding platforms. |
| 2026-06-07 | Mobile Spacing for Problem Modal Link | Added mt-2 md:mt-0 margin classes on the modal external link to separate it vertically from title labels when stacked. |
| 2026-06-07 | Cohesive Cyan Borders Integration | Replaced grey borders (#444450 and border-border) with cyan accent borders (border-accent/40, border-accent/30, and border-accent/20) for a unified developer theme. |
| 2026-06-07 | Custom Delete Confirmation Dialog | Created a custom, styled DeleteConfirmDialog component using Radix UI portals to replace native browser confirm() dialogs for list, problem, and solution deletions. |






