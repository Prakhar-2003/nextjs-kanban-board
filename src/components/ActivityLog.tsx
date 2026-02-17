"use client"

import { useTask } from "@/context/TaskContext"

export default function ActivityLog() {
  const { state } = useTask()

  if (state.logs.length === 0) {
    return (
      <div className="mt-10">
        <h2 className="text-xl font-semibold mb-3">
          Activity Log
        </h2>
        <div className="bg-gray-800 p-4 rounded text-gray-400">
          No activity yet
        </div>
      </div>
    )
  }

  return (
    <div className="mt-10">
      <h2 className="text-xl font-semibold mb-3">
        Activity Log
      </h2>

      <div className="bg-gray-800 p-4 rounded max-h-60 overflow-y-auto">
        {state.logs.map((log) => (
          <div
            key={log.id}
            className="text-sm text-gray-300 mb-2"
          >
            {log.message}
          </div>
        ))}
      </div>
    </div>
  )
}

