# CodeVault 🔐💻

CodeVault is a developer-focused, high-fidelity personal workspace to store, organize, and optimize coding solutions from any platform (LeetCode, HackerRank, GeeksforGeeks, etc.). It features a premium slate-charcoal cybernetic design system with neon-cyan glows, a robust custom confirmation modal layer, full-screen mobile accessibility, and real-time syncing powered by Firebase.

---

## ✨ Features

- **Personalized Vault Directories (Lists)**: Group your algorithmic challenges by topic (e.g., *Dynamic Programming*, *Graph Algorithms*, *NeetCode 150*) with pagination, real-time lists sync, and stats badges.
- **Generic Platform Support**: Add coding problems from any coding site. Built-in schemas accept any valid URL.
- **Optimize Multiple Solutions**: Save and edit up to 5 distinct solutions per problem to track complexity transitions (e.g., from an $O(N^2)$ brute-force approach to a clean $O(N)$ linear scan).
- **PrismJS Syntax Highlighting**: Read your solutions in style. Tomorrow-Night styling theme applied to Python, Go, C++, Java, JavaScript, and TypeScript blocks.
- **Premium Dark Design**: Curated slate-charcoal interface (`#121214`) featuring bright neon-cyan borders (`#00E5FF`), subtle hover glows, and responsive styling.
- **Robust Custom Modals**: Replaced native browser `confirm()` dialogues with a fully custom, Radix UI Portal-powered `DeleteConfirmDialog` with warning-red indicators for deleting lists, problems, and solutions.
- **Accessible Mobile Layout**: Full-screen modal sheets (`h-full w-full border-0 rounded-none`), safe close-button spacing offsets (`mt-2 md:mt-0`), and touch-device font zoom prevention (minimum input sizes of `16px`).
- **Firebase Authentication**: Quick onboarding using Google Sign-In with protected routing gates.

---

## 🛠️ Tech Stack

- **Framework**: [React 19](https://react.dev/) + [Vite](https://vite.dev/)
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **Styling**: [Tailwind CSS v3](https://tailwindcss.com/)
- **Icons**: [Lucide React](https://lucide.dev/)
- **Primitives**: [Radix UI](https://www.radix-ui.com/)
- **Form Management**: [React Hook Form](https://react-hook-form.com/) + [Zod](https://zod.dev/)
- **Backend & Auth**: [Firebase (Auth, Firestore)](https://firebase.google.com/)
- **Syntax Highlighting**: [PrismJS](https://prismjs.com/)

---

## 📂 Project Architecture

```
codevault/
├── public/                  # Static assets & SVG icons
├── src/
│   ├── assets/              # Styling resources and standard graphics
│   ├── components/
│   │   ├── auth/            # LoginPage & ProtectedRoute controllers
│   │   ├── layout/          # Navbar & Breadcrumb components
│   │   ├── lists/           # ListCard, ListGrid, and CreateListDialog
│   │   ├── problems/        # ProblemRow, ProblemTable, and AddProblemDialog
│   │   ├── problem-modal/   # Full-screen ProblemModal, SolutionEditor, and CodeBlock
│   │   └── ui/              # Radix UI primitives & custom DeleteConfirmDialog
│   ├── hooks/               # Custom hooks (useAuth, useLists, useProblems)
│   ├── lib/                 # Core Firebase & validations schemas (Zod)
│   ├── pages/               # ListPage & Dashboard page components
│   ├── types/               # Core TypeScript definitions (Problem, List, Solution)
│   ├── App.tsx              # Main routing entries
│   ├── main.tsx             # DOM rendering bootstrapper
│   └── index.css            # Custom baseline scrollbar and glow animations
├── firestore.rules          # Firestore database security rules
├── tailwind.config.js       # Custom design tokens, borders, and colors configuration
└── vite.config.ts           # Bundler config containing path alias resolver (@/*)
```

---

## ⚡ Getting Started

### 1. Clone the Project & Install Dependencies
First, check out the repository and install the npm packages:
```bash
npm install
```

### 2. Configure Firebase Variables
Create an `.env.local` file in the root directory and enter your Firebase configuration details:
```env
VITE_FIREBASE_API_KEY=your-api-key
VITE_FIREBASE_AUTH_DOMAIN=your-project.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=your-project-id
VITE_FIREBASE_STORAGE_BUCKET=your-project.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=your-sender-id
VITE_FIREBASE_APP_ID=your-app-id
```

Make sure that **Google Auth** is enabled in the Firebase console and that **Cloud Firestore** is initialized.

### 3. Local Development Server
Start the local hot-reloading dev server:
```bash
npm run dev
```
Open [http://localhost:5173](http://localhost:5173) in your browser.

### 4. Build for Production
To bundle the application into static production assets (`dist/`):
```bash
npm run build
```

---

## 🎨 Core Design Decisions

1. **Theme Isolation**: The app is locked in a high-fidelity dark charcoal theme (`#121214` background, `#1a1a22` surfaces, `#00E5FF` accents).
2. **Cyan Accent Framework**: Active borders leverage `border-accent/40`, `border-accent/30`, and `border-accent/20` opacities to draw precise glowing boundaries.
3. **No Native Popups**: Standard `confirm()` alerts are replaced by a modular React component that uses Radix portals to bypass layout clipping or z-index overlapping.
4. **Mobile Responsiveness**: Font inputs switch from `text-base` (preventing iOS Safari viewport auto-zoom) down to `md:text-sm` for compact desktop styling.
