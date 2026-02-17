"use client"

import { createContext, useContext, useEffect, useState } from "react"
import { useRouter } from "next/navigation"

type AuthContextType = {
  user: string | null
  login: (email: string, password: string, remember: boolean) => boolean
  logout: () => void
}

const AuthContext = createContext<AuthContextType | null>(null)

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<string | null>(null)
  const router = useRouter()

  useEffect(() => {
    const savedUser = localStorage.getItem("auth")
    if (savedUser) setUser(savedUser)
  }, [])

  const login = (email: string, password: string, remember: boolean) => {
    if (email === "intern@demo.com" && password === "intern123") {
      setUser(email)
      if (remember) {
        localStorage.setItem("auth", email)
      }
      return true
    }
    return false
  }

  const logout = () => {
    setUser(null)
    localStorage.removeItem("auth")
    router.push("/login")
  }

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error("useAuth must be used inside AuthProvider")
  }
  return context
}
