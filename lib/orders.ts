"use client"
export type Order = {
    id: string
    amount: number
    createdAt: number
    items: Array<{ id: number; name: string; price: number; qty: number; size?: string }>
    address: { full: string; name: string; phone: string }
}

export function saveOrder(order: Order) {
    const raw = localStorage.getItem('orders')
    const list: Order[] = raw ? JSON.parse(raw) : []
    list.unshift(order)
    localStorage.setItem('orders', JSON.stringify(list))
}

export function getOrders(): Order[] {
    const raw = localStorage.getItem('orders')
    return raw ? JSON.parse(raw) : []
}
