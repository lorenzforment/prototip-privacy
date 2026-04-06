import { createContext, useContext, useState } from 'react'
import {
  mockUser,
  mockActresses,
  mockNotifications,
  mockCreditHistory,
  mockMyMedia,
} from '../mocked/data'

const AppContext = createContext()

export function AppProvider({ children }) {
  const [isLoggedIn, setIsLoggedIn] = useState(() => localStorage.getItem('isLoggedIn') === 'true')
  const [user, setUser] = useState(mockUser)
  const [actresses, setActresses] = useState(
    mockActresses.map((a) => {
      const existing = a.chatHistory ?? []
      const initialHistory =
        existing.length === 0 && a.isUnlocked && a.greeting
          ? [{ id: 0, from: 'ai', text: a.greeting, time: '09:00' }]
          : existing
      return { ...a, chatHistory: initialHistory }
    })
  )
  const [notifications, setNotifications] = useState(mockNotifications)
  const [creditHistory, setCreditHistory] = useState(mockCreditHistory)
  const [myMedia, setMyMedia] = useState(mockMyMedia)

  const login = () => { setIsLoggedIn(true); localStorage.setItem('isLoggedIn', 'true') }
  const logout = () => { setIsLoggedIn(false); localStorage.removeItem('isLoggedIn') }

  const deductCredits = (amount) => {
    setUser((prev) => ({ ...prev, credits: prev.credits - amount }))
  }

  const addCredits = (amount) => {
    const now = new Date()
    const dateStr = now.toLocaleDateString('pt-BR') + ' ' + now.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })
    setCreditHistory((prev) => [
      { id: Date.now(), type: 'Compra de pacote', actress: null, date: dateStr, credits: amount, balance: user.credits + amount },
      ...prev,
    ])
    setUser((prev) => ({ ...prev, credits: prev.credits + amount }))
  }

  const unlockActress = (handle, months) => {
    const actress = actresses.find((a) => a.handle === handle)
    if (!actress) return false
    const cost = months === 1 ? actress.cost1Month : actress.cost3Months
    if (user.credits < cost) return false

    const now = new Date()
    const expDate = new Date(now)
    expDate.setMonth(expDate.getMonth() + months)
    const expiresAt = expDate.toISOString().split('T')[0]
    const dateStr = now.toLocaleDateString('pt-BR') + ' ' + now.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })

    setActresses((prev) =>
      prev.map((a) => a.handle === handle ? { ...a, isUnlocked: true, expiresAt } : a)
    )
    setCreditHistory((prev) => [
      { id: Date.now(), type: 'Desbloqueio de atriz', actress: actress.name, date: dateStr, credits: -cost, balance: user.credits - cost },
      ...prev,
    ])
    deductCredits(cost)
    return true
  }

  const addCreditTransaction = (type, actressName, amount) => {
    const now = new Date()
    const dateStr = now.toLocaleDateString('pt-BR') + ' ' + now.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })
    setCreditHistory((prev) => [
      { id: Date.now(), type, actress: actressName, date: dateStr, credits: -amount, balance: user.credits - amount },
      ...prev,
    ])
    deductCredits(amount)
  }

  const addToMyMedia = (item) => {
    setMyMedia((prev) => [{ id: Date.now(), ...item }, ...prev])
  }

  const markNotificationRead = (id) => {
    setNotifications((prev) => prev.map((n) => (n.id === id ? { ...n, read: true } : n)))
  }

  const markAllNotificationsRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })))
  }

  const deleteNotification = (id) => {
    setNotifications((prev) => prev.filter((n) => n.id !== id))
  }

  const clearAllNotifications = () => {
    setNotifications([])
  }

  const addChatMessage = (handle, message) => {
    setActresses((prev) =>
      prev.map((a) =>
        a.handle === handle
          ? { ...a, chatHistory: [...a.chatHistory, message] }
          : a
      )
    )
  }

  const resetChat = (handle) => {
    setActresses((prev) =>
      prev.map((a) => a.handle === handle ? { ...a, chatHistory: [] } : a)
    )
  }

  const deleteChat = (handle) => {
    setActresses((prev) =>
      prev.map((a) => a.handle === handle ? { ...a, chatHistory: [] } : a)
    )
  }

  const unreadCount = notifications.filter((n) => !n.read).length

  return (
    <AppContext.Provider
      value={{
        isLoggedIn, login, logout,
        user, setUser,
        actresses, setActresses,
        notifications, markNotificationRead, markAllNotificationsRead, deleteNotification, clearAllNotifications, unreadCount,
        creditHistory,
        myMedia,
        deductCredits, addCredits,
        unlockActress, addCreditTransaction, addToMyMedia,
        addChatMessage, resetChat, deleteChat,
      }}
    >
      {children}
    </AppContext.Provider>
  )
}

export const useApp = () => useContext(AppContext)
