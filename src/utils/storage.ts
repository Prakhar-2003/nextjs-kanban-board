export function saveToStorage<T>(key: string, value: T): void {
  if (typeof window !== "undefined") {
    localStorage.setItem(key, JSON.stringify(value))
  }
}

export function getFromStorage<T>(key: string): T | null {
  if (typeof window === "undefined") return null

  const item = localStorage.getItem(key)

  if (!item) return null

  try {
    return JSON.parse(item) as T
  } catch {
    return null
  }
}
