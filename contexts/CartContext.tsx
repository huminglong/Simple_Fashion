"use client"
import React, { createContext, useContext, useEffect, useMemo, useState } from 'react'

export type CartItem = { id: number; name: string; price: number; qty: number; size?: string; image?: string }

type CartContextType = {
    items: CartItem[]
    add: (item: CartItem) => void
    remove: (id: number) => void
    clear: () => void
    total: number
}

const CartContext = createContext<CartContextType | undefined>(undefined)

export function CartProvider({ children }: { children: React.ReactNode }) {
    const [items, setItems] = useState<CartItem[]>([])

    useEffect(() => {
        const raw = localStorage.getItem('cart')
        if (raw) setItems(JSON.parse(raw))
    }, [])

    useEffect(() => {
        localStorage.setItem('cart', JSON.stringify(items))
    }, [items])

    const add = (item: CartItem) => {
        setItems(prev => {
            const idx = prev.findIndex(p => p.id === item.id && p.size === item.size)
            if (idx >= 0) {
                const copy = [...prev]
                copy[idx] = { ...copy[idx], qty: copy[idx].qty + item.qty }
                return copy
            }
            return [...prev, item]
        })
    }

    const remove = (id: number) => setItems(prev => prev.filter(p => p.id !== id))
    const clear = () => setItems([])
    const total = useMemo(() => items.reduce((s, it) => s + it.price * it.qty, 0), [items])

    return (
        <CartContext.Provider value={{ items, add, remove, clear, total }}>
            {children}
        </CartContext.Provider>
    )
}

export function useCart() {
    const ctx = useContext(CartContext)
    if (!ctx) throw new Error('useCart must be used within CartProvider')
    return ctx
}
