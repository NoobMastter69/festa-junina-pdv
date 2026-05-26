import { useState, useEffect } from 'react'

export function useLocalStorage(key, initialValue) {
  const [storedValue, setStoredValue] = useState(() => {
    try {
      const item = window.localStorage.getItem(key)
      return item ? JSON.parse(item) : initialValue
    } catch {
      return initialValue
    }
  })

  const setValue = (value) => {
    try {
      const valueToStore = value instanceof Function ? value(storedValue) : value
      setStoredValue(valueToStore)
      window.localStorage.setItem(key, JSON.stringify(valueToStore))
    } catch (e) {
      console.error('localStorage error:', e)
    }
  }

  useEffect(() => {
    const sync = () => {
      try {
        const raw = window.localStorage.getItem(key)
        setStoredValue(raw ? JSON.parse(raw) : initialValue)
      } catch {}
    }

    const handleStorage = (e) => {
      if (e.key === key) sync()
    }

    // dispara ao trocar de aba (tab que ficou em segundo plano pode ter perdido eventos)
    const handleVisibility = () => {
      if (document.visibilityState === 'visible') sync()
    }

    window.addEventListener('storage', handleStorage)
    document.addEventListener('visibilitychange', handleVisibility)
    return () => {
      window.removeEventListener('storage', handleStorage)
      document.removeEventListener('visibilitychange', handleVisibility)
    }
  }, [key])

  return [storedValue, setValue]
}
