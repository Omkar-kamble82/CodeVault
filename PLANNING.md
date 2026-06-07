# CodeVault — Master Project Plan

## 🧠 How to Use This File
- Read this file at the start of EVERY chat session before doing anything
- Also read `PROGRESS.md` to know what is already built
- Also read `DECISIONS.md` for any architecture or style choices made during development
- Work on ONE atomic task at a time
- Never regenerate files that are already marked done in PROGRESS.md

---

## 📌 Project Overview
**CodeVault** is a personal full-stack web app for organizing and storing
LeetCode problem solutions. Think of it as a private vault — clean,
fast, and built for developers.

- **Frontend:** React (Vite) + TypeScript + Tailwind CSS + shadcn/ui
- **Backend/DB:** Firebase — Firestore, Auth, Hosting
- **Auth:** Google OAuth only (Firebase Auth)
- **Syntax Highlighting:** Prism.js (read-only highlighted code blocks)
- **Theme:** Modern dark — black background, neon cyan accent
- **Font:** JetBrains Mono or Fira Code for code, Inter for all UI text

---

## 🎨 Design System

### Philosophy
Modern, minimal, and developer-focused. Inspired by tools like
Linear, Vercel, and Raycast. Every element should feel intentional —
no clutter, no gradients unless subtle, no rounded-everything.
Sharp edges where needed, breathing room always.

### Color Palette
Background:     #0a0a0a   (near black)
Surface:        #111111   (cards, modals)
Surface Raised: #1a1a1a   (inputs, dropdowns)
Border:         #222222   (default)
Border Hover:   #00E5FF   (neon cyan on focus/hover)
Neon Accent:    #00E5FF   (cyan — primary interactive color)
Neon Glow:      box-shadow: 0 0 10px #00E5FF55
Text Primary:   #e5e5e5
Text Muted:     #888888
Text Disabled:  #444444
Difficulty:
Easy:   #00FF88 (neon green)
Medium: #FFD700 (neon yellow)
Hard:   #FF4444 (neon red)

### Typography
- UI text: `Inter` (clean, modern, readable)
- Code blocks: `JetBrains Mono` or `Fira Code`
- Sizes follow Tailwind defaults (text-sm, text-base, text-lg)

### Component Style Rules
- Cards: dark surface `#111`, thin `#222` border, on hover border shifts
  to neon cyan with subtle glow
- Buttons: primary = neon cyan text on dark bg with cyan border + glow
  on hover. Ghost = muted, border on hover only
- Inputs/Selects: dark bg `#1a1a1a`, border `#222`, neon cyan ring on focus
- Badges: small, pill-shaped, color matches difficulty
- Modals/Dialogs: dark surface, thin border, backdrop blur
- Spacing: generous padding, never cramped. Use 16px/24px/32px rhythm
- Animations: subtle. 150ms ease transitions on hover/focus only.
  No bouncy or playful animations — keep it sharp and fast

---

## 🗂️ Firestore Data Model
users/{userId}/
lists/{listId}/
- name: string (required, max 50 chars)
- description: string (optional, max 200 chars)
- createdAt: timestamp
- problemCount: number
lists/{listId}/problems/{problemId}/
- title: string (required)
- difficulty: "Easy" | "Medium" | "Hard"
- leetcodeLink: string (URL, required)
- tags: string[] (optional — for future search feature)
- createdAt: timestamp
- solutions: Solution[] (array, max 5)
Solution shape (inside array):
- id: string (nanoid)
- title: string (e.g. "Brute Force", "Sliding Window")
- language: "python" | "javascript" | "typescript" | "cpp" | "java" | "go"
- code: string
- timeComplexity: string (e.g. "O(n log n)")
- spaceComplexity: string (e.g. "O(1)")

### Key Data Decisions
- Solutions are stored as an **array inside the problem document**
  (not a subcollection) — max 5, enforced frontend + Firestore rules
- All data is scoped under `users/{userId}/` for per-user isolation
- `tags` field exists on every problem even though search is a future
  feature — data must be future-ready

---

## 📁 Folder Structure
codevault/
├── public/
├── src/
│   ├── components/
│   │   ├── auth/
│   │   │   ├── LoginPage.tsx
│   │   │   └── ProtectedRoute.tsx
│   │   ├── layout/
│   │   │   ├── Navbar.tsx
│   │   │   └── Breadcrumb.tsx
│   │   ├── lists/
│   │   │   ├── ListCard.tsx
│   │   │   ├── ListGrid.tsx
│   │   │   └── CreateListDialog.tsx
│   │   ├── problems/
│   │   │   ├── ProblemRow.tsx
│   │   │   ├── ProblemTable.tsx
│   │   │   └── AddProblemDialog.tsx
│   │   ├── problem-modal/
│   │   │   ├── ProblemModal.tsx
│   │   │   ├── SolutionTabs.tsx
│   │   │   ├── SolutionEditor.tsx
│   │   │   └── CodeBlock.tsx
│   │   └── ui/               ← shadcn components (auto-generated)
│   ├── pages/
│   │   ├── Dashboard.tsx
│   │   └── ListPage.tsx
│   ├── hooks/
│   │   ├── useAuth.ts
│   │   ├── useLists.ts
│   │   └── useProblems.ts
│   ├── lib/
│   │   ├── firebase.ts        ← Firebase app init
│   │   ├── firestore.ts       ← All Firestore CRUD helpers
│   │   └── validations.ts     ← Zod schemas
│   ├── types/
│   │   └── index.ts           ← All TypeScript interfaces
│   ├── App.tsx
│   └── main.tsx
├── PLANNING.md                ← This file
├── PROGRESS.md                ← Session progress tracker
├── DECISIONS.md               ← Architecture & style decisions log
├── .cursorignore
├── .env.local
└── firebase.json

---

## 🔐 Firestore Security Rules

```js
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /users/{userId}/{document=**} {
      allow read, write: if request.auth != null
                         && request.auth.uid == userId;
    }
  }
}
```

---

## 🌐 Pages & Routes

### `/login`
- Full-screen centered layout
- CodeVault logo/wordmark at top
- "Continue with Google" button — neon cyan border + glow
- Redirects to `/` if already authenticated

### `/` — Dashboard (Protected)
- Navbar: CodeVault logo (left) + user avatar + logout (right)
- Page title: "Your Lists"
- Grid of ListCards (3 cols desktop, 2 tablet, 1 mobile)
- Each card: name, description (truncated), problem count badge,
  created date, hover neon glow
- Empty state: centered icon + "No lists yet" + "Create your first list" button
- Floating "+ New List" button (bottom-right or top-right of grid)
- Clicking a card → navigates to `/list/:listId`

### Create List Dialog (shadcn Dialog)
- Fields: Name (required), Description (optional)
- Validated with React Hook Form + Zod
- On success: optimistic update + toast notification

### `/list/:listId` — Problems Page (Protected)
- Breadcrumb: Dashboard > [List Name]
- Header: List name + description + total problem count badge
- "+ Add Problem" button top-right
- Problem table rows: Title | Difficulty badge | Solutions count |
  LeetCode link icon | Created date
- Clicking a row → opens ProblemModal
- Empty state: "No problems in this list yet" + Add Problem button

### Add Problem Dialog (shadcn Dialog)
- Fields: Title (required), Difficulty (required, Select),
  LeetCode Link (required, URL)
- On success: optimistic update + toast

### Problem Modal (shadcn Dialog — large/fullscreen)
- Header: Problem title + Difficulty badge + "Open in LeetCode" button
- Tabs for each solution (max 5), labeled by solution title
- "+ Add Solution" button (disabled at 5)
- Each solution tab:
  - Solution name input
  - Language selector
  - Paste area (textarea) → on save renders as Prism.js highlighted block
  - Toggle between Edit and View mode
  - Time Complexity + Space Complexity inputs
  - Delete solution button
- All changes auto-save or save on explicit "Save" button

---

## ⚙️ Environment Variables (`.env.local`)
VITE_FIREBASE_API_KEY=
VITE_FIREBASE_AUTH_DOMAIN=
VITE_FIREBASE_PROJECT_ID=
VITE_FIREBASE_STORAGE_BUCKET=
VITE_FIREBASE_MESSAGING_SENDER_ID=
VITE_FIREBASE_APP_ID=

---

## 📦 Key Dependencies
react, react-dom, react-router-dom
firebase
tailwindcss, @tailwindcss/typography
shadcn/ui (Button, Card, Dialog, Tabs, Badge,
Select, Input, Textarea, Avatar,
DropdownMenu, Toast)
react-hook-form
zod
@hookform/resolvers
prismjs + @types/prismjs
nanoid

---

## 🚀 Build Phases

### Phase 1 — Project Setup
- Vite + React + TypeScript scaffold
- Tailwind config with custom neon theme
- shadcn/ui init
- Firebase project setup + `.env.local`
- `.cursorignore` + folder structure

### Phase 2 — Auth
- `firebase.ts` init
- Google OAuth login flow
- `useAuth.ts` hook + `AuthProvider` context
- `LoginPage.tsx` + `ProtectedRoute.tsx`

### Phase 3 — Lists (Dashboard)
- Firestore CRUD for lists in `firestore.ts`
- `useLists.ts` hook
- `ListCard.tsx` + `ListGrid.tsx`
- `CreateListDialog.tsx` with form validation
- `Dashboard.tsx` page with empty state

### Phase 4 — Problems (List Page)
- Firestore CRUD for problems
- `useProblems.ts` hook
- `ProblemTable.tsx` + `ProblemRow.tsx`
- `AddProblemDialog.tsx`
- `ListPage.tsx` with breadcrumb + empty state

### Phase 5 — Problem Modal & Solutions
- `ProblemModal.tsx` shell
- `SolutionTabs.tsx` with add/delete
- `SolutionEditor.tsx` with edit/view toggle
- `CodeBlock.tsx` with Prism.js highlighting
- Firestore update for solutions array

### Phase 6 — Polish & Deploy
- Toast notifications on all actions
- Loading skeletons on data fetch
- Responsive layout pass (mobile + tablet)
- Firestore security rules deploy
- Firebase Hosting deploy

---

## 🔮 Future Features (Design With These In Mind — Do Not Build Yet)
- `/search` page: search problems by title, tags, difficulty across all lists
- Problem status: solved / unsolved / revisit
- Favorites / bookmarks
- Export list as PDF or markdown
- Stats dashboard (problems solved per difficulty etc.)

---