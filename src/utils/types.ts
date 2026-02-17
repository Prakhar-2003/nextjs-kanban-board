export type TaskStatus = "Todo" | "Doing" | "Done"

export type Task = {
  id: string
  title: string
  description?: string
  priority?: "Low" | "Medium" | "High"
  dueDate?: string
  tags?: string[]
  createdAt: string
  status: TaskStatus
}

export type ActivityLog = {
  id: string
  message: string
  timestamp: string
}
