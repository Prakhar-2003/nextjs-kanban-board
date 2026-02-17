"use client"

import {
  createContext,
  useContext,
  useReducer,
  useEffect,
  ReactNode,
} from "react"
import { Task, ActivityLog } from "@/utils/types"
import { saveToStorage, getFromStorage } from "@/utils/storage"
import { v4 as uuidv4 } from "uuid"

type State = {
  tasks: Task[]
  logs: ActivityLog[]
}

type Action =
  | { type: "ADD_TASK"; payload: Task }
  | { type: "DELETE_TASK"; payload: string }
  | { type: "MOVE_TASK"; payload: { id: string; status: Task["status"] } }
  | { type: "RESET" }

const initialState: State = {
  tasks: [],
  logs: [],
}

function reducer(state: State, action: Action): State {
  switch (action.type) {
    case "ADD_TASK":
      return {
        tasks: [...state.tasks, action.payload],
        logs: [
          {
            id: uuidv4(),
            message: `Task "${action.payload.title}" created`,
            timestamp: new Date().toISOString(),
          },
          ...state.logs,
        ],
      }

    case "DELETE_TASK":
      return {
        tasks: state.tasks.filter((t) => t.id !== action.payload),
        logs: [
          {
            id: uuidv4(),
            message: `Task deleted`,
            timestamp: new Date().toISOString(),
          },
          ...state.logs,
        ],
      }

    case "MOVE_TASK":
      return {
        tasks: state.tasks.map((t) =>
          t.id === action.payload.id
            ? { ...t, status: action.payload.status }
            : t
        ),
        logs: [
          {
            id: uuidv4(),
            message: `Task moved to ${action.payload.status}`,
            timestamp: new Date().toISOString(),
          },
          ...state.logs,
        ],
      }

    case "RESET":
      return initialState

    default:
      return state
  }
}

const TaskContext = createContext<
  { state: State; dispatch: React.Dispatch<Action> } | undefined
>(undefined)

export function TaskProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(
    reducer,
    initialState,
    () => getFromStorage<State>("taskBoard") || initialState
  )

  useEffect(() => {
    saveToStorage("taskBoard", state)
  }, [state])

  return (
    <TaskContext.Provider value={{ state, dispatch }}>
      {children}
    </TaskContext.Provider>
  )
}

export function useTask() {
  const context = useContext(TaskContext)
  if (!context) {
    throw new Error("useTask must be used within TaskProvider")
  }
  return context
}
