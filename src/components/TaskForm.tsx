"use client"

import { useState } from "react"
import { useTask } from "@/context/TaskContext"
import { Task } from "@/utils/types"
import { v4 as uuidv4 } from "uuid"

type Props = {
  onClose: () => void
}

export default function TaskForm({ onClose }: Props) {
  const { dispatch } = useTask()

  const [title, setTitle] = useState("")
  const [description, setDescription] = useState("")
  const [priority, setPriority] = useState<"Low" | "Medium" | "High">("Medium")
  const [dueDate, setDueDate] = useState("")

  const handleSubmit = () => {
    if (!title.trim()) {
      alert("Title is required")
      return
    }

    const newTask: Task = {
      id: uuidv4(),
      title,
      description,
      priority,
      dueDate,
      tags: [],
      createdAt: new Date().toISOString(),
      status: "Todo",
    }

    dispatch({ type: "ADD_TASK", payload: newTask })
    onClose()
  }

  return (
    <div className="bg-gray-800 p-6 rounded mb-6">
      <h2 className="text-lg font-semibold mb-4">Create Task</h2>

      <input
        type="text"
        placeholder="Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        className="w-full mb-3 px-3 py-2 rounded bg-gray-700 text-white"
      />

      <textarea
        placeholder="Description"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        className="w-full mb-3 px-3 py-2 rounded bg-gray-700 text-white"
      />

      <select
        value={priority}
        onChange={(e) =>
          setPriority(e.target.value as "Low" | "Medium" | "High")
        }
        className="w-full mb-3 px-3 py-2 rounded bg-gray-700 text-white"
      >
        <option value="Low">Low</option>
        <option value="Medium">Medium</option>
        <option value="High">High</option>
      </select>

      <input
        type="date"
        value={dueDate}
        onChange={(e) => setDueDate(e.target.value)}
        className="w-full mb-4 px-3 py-2 rounded bg-gray-700 text-white"
      />

      <div className="flex gap-4">
        <button
          onClick={handleSubmit}
          className="bg-black text-white px-4 py-2 rounded"
        >
          Create
        </button>

        <button
          onClick={onClose}
          className="bg-gray-600 text-white px-4 py-2 rounded"
        >
          Cancel
        </button>
      </div>
    </div>
  )
}
