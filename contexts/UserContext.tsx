"use client"
import React, { createContext, useContext, useEffect, useState } from 'react'

type User = { id: string; email: string }

type UserContextType = {
    user: User | null
    login: (email: string) => void
    logout: () => void
}

const UserContext = createContext<UserContextType | undefined>(undefined)

export function UserProvider({ children }: { children: React.ReactNode }) {
    const [user, setUser] = useState<User | null>(null)

    useEffect(() => {
        const raw = localStorage.getItem('user')
        if (raw) setUser(JSON.parse(raw))
    }, [])

    useEffect(() => {
        if (user) localStorage.setItem('user', JSON.stringify(user))
        else localStorage.removeItem('user')
    }, [user])

    const login = (email: string) => setUser({ id: crypto.randomUUID(), email })
    const logout = () => setUser(null)

    return (
        <UserContext.Provider value={{ user, login, logout }}>{children}</UserContext.Provider>
    )
}

export function useUser() {
    const ctx = useContext(UserContext)
    if (!ctx) throw new Error('useUser must be used within UserProvider')
    return ctx
}
