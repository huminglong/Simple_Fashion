"use client"
import Link from 'next/link'
import Image from 'next/image'
import { useCart } from '../../contexts/CartContext'

export default function CartPage() {
    const { items, remove, total } = useCart()
    return (
        <div className="container py-8">
            <h1 className="h1">购物车</h1>
            {items.length === 0 ? (
                <div className="mt-6 text-brand-secondary">购物车空空如也，去逛逛吧～</div>
            ) : (
                <div className="mt-6 grid md:grid-cols-3 gap-8">
                    <div className="md:col-span-2 space-y-4">
                        {items.map((it, idx) => (
                            <div key={`${it.id}-${idx}`} className="flex gap-4 border p-3 items-center">
                                {it.image ? (
                                    <div className="relative w-20 h-28 bg-neutral-100">
                                        <Image src={it.image} alt={it.name} fill className="object-cover" />
                                    </div>
                                ) : null}
                                <div className="flex-1">
                                    <div className="font-medium">{it.name}</div>
                                    <div className="text-sm text-brand-secondary">尺码: {it.size ?? '-'}</div>
                                    <div className="mt-1">¥ {it.price} × {it.qty}</div>
                                </div>
                                <button className="btn" onClick={() => remove(it.id)}>移除</button>
                            </div>
                        ))}
                    </div>
                    <div>
                        <div className="border p-4">
                            <div className="flex justify-between"><span>商品金额</span><span>¥ {total.toFixed(2)}</span></div>
                            <div className="flex justify-between mt-2 text-brand-secondary"><span>运费</span><span>¥ 0.00</span></div>
                            <div className="flex justify-between mt-2 font-medium"><span>应付</span><span>¥ {total.toFixed(2)}</span></div>
                            <Link href="/checkout" className="btn btn-primary w-full mt-4">去结算</Link>
                        </div>
                    </div>
                </div>
            )}
        </div>
    )
}
