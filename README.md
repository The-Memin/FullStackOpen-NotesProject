# FullStackOpen-NotesProject

Monorepo for completing the *Full Stack Open* course exercises, bringing together **frontend, backend, and testing** in a single project.

---

## 📂 Project Structure

```
FullStackOpen-NotesProject/
│── frontend/   # React app (notes frontend)
│── backend/    # Express API (notes backend)
│── playwright-test/      # Playwright E2E tests
│── .gitignore
│── README.md
│── package.json
│── pnpm-workspace.yaml (or yarn/npm workspaces config)
```

---

## 🚀 Getting Started

### 1. Clone the repository
```bash
git clone https://github.com/The-Memin/FullStackOpen-NotesProject.git
cd FullStackOpen-NotesProject
```

### 2. Install dependencies
This monorepo uses **pnpm workspaces** (recommended).  
If you don’t have pnpm:
```bash
npm install -g pnpm
```

Then install all dependencies:
```bash
pnpm install
```

### 3. Run the projects

#### Start the backend (Express)
```bash
pnpm --filter backend dev
```
Runs the API at [http://localhost:5173](http://localhost:4000).

#### Start the frontend (React)
```bash
pnpm --filter frontend dev
```
Runs the app at [http://localhost:3001](http://localhost:3000).

#### Run Playwright tests
```bash
pnpm --filter tests test
```

---

## 🛠 Scripts (root)

From the root of the repo, you can use:

```bash
pnpm dev:frontend   # Start frontend
pnpm dev:backend    # Start backend
pnpm test:e2e-playwright       # Run Playwright tests
```

---

## 📦 Tech Stack

- **Frontend**: React + Vite
- **Backend**: Node.js + Express
- **Testing**: Playwright
- **Package Manager**: pnpm (workspaces)

---

## 📝 Notes

- Each subproject (`frontend/`, `backend/`, `tests/`) has its own `package.json`.
- Shared dependencies can be added to the root `package.json`.
- You can also replace `pnpm` with `yarn` or `npm` workspaces if preferred.

---

## 📖 Full Stack Open

This repository follows the exercises and examples from the [Full Stack Open](https://fullstackopen.com/en/) course by the University of Helsinki.