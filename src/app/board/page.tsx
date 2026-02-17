"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { useAuth } from "@/context/AuthContext"
import { TaskProvider, useTask } from "@/context/TaskContext"
import { Task } from "@/utils/types"
import ActivityLog from "@/components/ActivityLog"
import TaskForm from "@/components/TaskForm"
import { DndContext, useDroppable, useDraggable } from "@dnd-kit/core"
import { CSS } from "@dnd-kit/utilities"

function BoardContent() {
  const { user, logout } = useAuth()
  const { state, dispatch } = useTask()
  const router = useRouter()

  const [showForm, setShowForm] = useState(false)
  const [search, setSearch] = useState("")
  const [priorityFilter, setPriorityFilter] = useState("All")
  const [sortByDate, setSortByDate] = useState(false)

  useEffect(() => {
    if (!user) router.push("/login")
  }, [user, router])

  if (!user) return null

  const handleReset = () => {
    const confirmReset = confirm("Reset the board?")
    if (confirmReset) {
      dispatch({ type: "RESET" })
    }
  }

  // 🔎 Filtering + Sorting
  let filteredTasks: Task[] = state.tasks.filter((t) =>
    t.title.toLowerCase().includes(search.toLowerCase())
  )

  if (priorityFilter !== "All") {
    filteredTasks = filteredTasks.filter(
      (t) => t.priority === priorityFilter
    )
  }

  if (sortByDate) {
    filteredTasks = [...filteredTasks].sort((a, b) => {
      if (!a.dueDate) return 1
      if (!b.dueDate) return -1
      return (
        new Date(a.dueDate).getTime() -
        new Date(b.dueDate).getTime()
      )
    })
  }

  const todoTasks = filteredTasks.filter(
    (t) => t.status === "Todo"
  )
  const doingTasks = filteredTasks.filter(
    (t) => t.status === "Doing"
  )
  const doneTasks = filteredTasks.filter(
    (t) => t.status === "Done"
  )

  return (
    <div className="p-6">
      <div className="flex justify-between mb-6">
        <h1 className="text-2xl font-bold">Task Board</h1>
        <button
          onClick={logout}
          className="bg-red-500 text-white px-4 py-2 rounded"
        >
          Logout
        </button>
      </div>

      <div className="mb-6 flex gap-4">
        <button
          onClick={() => setShowForm(true)}
          className="bg-black text-white px-4 py-2 rounded"
        >
          Add Task
        </button>

        <button
          onClick={handleReset}
          className="bg-gray-600 text-white px-4 py-2 rounded"
        >
          Reset Board
        </button>
      </div>

      {showForm && (
        <TaskForm onClose={() => setShowForm(false)} />
      )}

      {/* Search + Filter + Sort */}
      <div className="mb-6 flex gap-4 items-center flex-wrap">
        <input
          type="text"
          placeholder="Search..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="px-3 py-2 rounded bg-gray-700 text-white"
        />

        <select
          value={priorityFilter}
          onChange={(e) => setPriorityFilter(e.target.value)}
          className="px-3 py-2 rounded bg-gray-700 text-white"
        >
          <option value="All">All Priorities</option>
          <option value="Low">Low</option>
          <option value="Medium">Medium</option>
          <option value="High">High</option>
        </select>

        <button
          onClick={() => setSortByDate(!sortByDate)}
          className="bg-gray-600 px-3 py-2 rounded text-white"
        >
          {sortByDate ? "Clear Sort" : "Sort by Due Date"}
        </button>
      </div>

      {/* 🟢 DRAG & DROP WRAPPER */}
      <DndContext
        onDragEnd={(event) => {
          const { active, over } = event
          if (!over) return

          dispatch({
            type: "MOVE_TASK",
            payload: {
              id: active.id as string,
              status: over.id as Task["status"],
            },
          })
        }}
      >
        <div className="grid grid-cols-3 gap-6">
          <Column title="Todo" tasks={todoTasks} />
          <Column title="Doing" tasks={doingTasks} />
          <Column title="Done" tasks={doneTasks} />
        </div>
      </DndContext>

      <ActivityLog />
    </div>
  )
}

function Column({
  title,
  tasks,
}: {
  title: string
  tasks: Task[]
}) {
  const { setNodeRef } = useDroppable({ id: title })

  return (
    <div
      ref={setNodeRef}
      className="bg-gray-800 p-4 rounded min-h-[300px]"
    >
      <h2 className="font-semibold mb-4 text-lg">{title}</h2>

      {tasks.map((task) => (
        <DraggableTask key={task.id} task={task} />
      ))}
    </div>
  )
}

function DraggableTask({ task }: { task: Task }) {
  const { dispatch } = useTask()

  const { attributes, listeners, setNodeRef, transform } =
    useDraggable({
      id: task.id,
    })

  const style = {
    transform: CSS.Translate.toString(transform),
  }

  return (
    <div
      ref={setNodeRef}
      style={style}
      {...listeners}
      {...attributes}
      className="bg-gray-700 p-3 rounded mb-3 shadow cursor-move"
    >
      <div className="flex justify-between items-center mb-2">
        <span>{task.title}</span>

        <button
          onClick={() =>
            dispatch({ type: "DELETE_TASK", payload: task.id })
          }
          className="text-red-400 text-sm"
        >
          ✕
        </button>
      </div>

      <div className="text-xs text-gray-400">
        {task.priority} {task.dueDate && `• ${task.dueDate}`}
      </div>
    </div>
  )
}

export default function BoardPage() {
  return (
    <TaskProvider>
      <BoardContent />
    </TaskProvider>
  )
}
