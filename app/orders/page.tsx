"use client"
import { getOrders, type Order } from '../../lib/orders'
import { useEffect, useState } from 'react'

export default function OrdersPage() {
    const [orders, setOrders] = useState<Order[]>([])
    useEffect(() => {
        setOrders(getOrders())
    }, [])
    return (
        <div className="container py-8">
            <h1 className="h1">历史订单</h1>
            {orders.length === 0 ? (
                <div className="mt-6 text-brand-secondary">暂无订单，完成一次结算后可在此查看。</div>
            ) : (
                <div className="mt-6 space-y-4">
                    {orders.map(o => (
                        <div key={o.id} className="border p-4">
                            <div className="flex justify-between text-sm">
                                <div>订单号：{o.id.slice(0, 8)}</div>
                                <div>{new Date(o.createdAt).toLocaleString('zh-CN')}</div>
                            </div>
                            <div className="mt-2">金额：¥ {o.amount.toFixed(2)}</div>
                            <div className="mt-2 text-sm text-brand-secondary">收货地址：{o.address.full}，{o.address.name}，{o.address.phone}</div>
                            <div className="mt-2 text-sm text-brand-secondary">共 {o.items.reduce((s, i) => s + i.qty, 0)} 件商品</div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    )
}
