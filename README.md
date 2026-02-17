# Next.js Kanban Task Board

A production-ready Kanban-style Task Board built using **Next.js 14 (App Router)**, **TypeScript**, and **Tailwind CSS**.

This application allows users to manage tasks with drag-and-drop functionality, filtering, sorting, activity tracking, and persistent storage.

---

## 🚀 Tech Stack

- Next.js 14 (App Router)
- TypeScript
- Tailwind CSS
- React Context API
- dnd-kit (Drag & Drop)
- LocalStorage (Persistence)

---

## ✨ Features

### 🔐 Authentication
- Simple login system
- Protected routes
- Redirect handling

### 📋 Task Management
- Create tasks (Title, Description, Priority, Due Date)
- Delete tasks
- Reset entire board
- Drag & drop between columns (Todo / Doing / Done)

### 🔎 Filtering & Sorting
- Search by title
- Filter by priority
- Sort by due date

### 📊 Activity Log
- Tracks task creation
- Tracks task movement
- Tracks deletion
- Chronological history

### 💾 Persistence
- Tasks and activity log stored in LocalStorage
- Data persists on refresh

### 🛡 TypeScript Strict Mode
- No implicit `any`
- Fully typed state management
- Production build safe

---

## 🗂 Folder Structure

src/
│
├── app/
│ ├── login/
│ ├── board/
│ └── page.tsx (redirects to login)
│
├── components/
│ ├── TaskForm.tsx
│ ├── ActivityLog.tsx
│
├── context/
│ ├── AuthContext.tsx
│ ├── TaskContext.tsx
│
├── utils/
│ ├── types.ts
│ ├── storage.ts


---

## 🛠 Installation & Setup

Clone the repository:

```bash
git clone <your-repo-link>
cd nextjs-kanban-board
Install dependencies:

npm install
Run development server:

npm run dev
Open:

http://localhost:3000