"use client"
import Image from 'next/image'
import { useCart } from '../../../contexts/CartContext'
import { useState } from 'react'

export default function ProductDetail({ params }: { params: { id: string } }) {
    const id = Number(params.id)
    const sizes = ['XS', 'S', 'M', 'L', 'XL']
    const { add } = useCart()
    const [size, setSize] = useState<string>('M')
    return (
        <div className="container py-8 grid md:grid-cols-2 gap-8">
            <div className="relative w-full aspect-[3/4] bg-neutral-100">
                <Image src={`https://picsum.photos/seed/detail-${id}/1200/1600`} alt={`商品${id}`} fill className="object-cover" />
            </div>
            <div>
                <h1 className="h1">极简连衣裙 {id}</h1>
                <div className="mt-2 text-brand-secondary">货号：A{id.toString().padStart(5, '0')}</div>
                <div className="mt-4 text-xl">¥ {299 + (id % 10) * 10}</div>

                <div className="mt-6">
                    <div className="text-sm text-brand-secondary mb-2">尺码</div>
                    <div className="flex gap-2">
                        {sizes.map(s => (
                            <button
                                key={s}
                                className={`btn ${size === s ? 'btn-primary' : ''}`}
                                onClick={() => setSize(s)}
                                aria-label={`选择尺码 ${s}`}
                            >{s}</button>
                        ))}
                    </div>
                </div>

                <div className="mt-6 flex gap-3">
                    <button
                        className="btn btn-primary"
                        onClick={() => add({ id, name: `极简连衣裙 ${id}`, price: 299 + (id % 10) * 10, qty: 1, size, image: `https://picsum.photos/seed/detail-${id}/600/800` })}
                    >加入购物车</button>
                    <a className="btn btn-outline" href="/checkout">立即购买</a>
                </div>

                <div className="mt-10">
                    <div className="h3">用户评价</div>
                    <div className="mt-3 space-y-4 text-sm">
                        {[1, 2, 3].map(n => (
                            <div key={n} className="border-t pt-3">
                                <div className="font-medium">用户{n}</div>
                                <div className="text-brand-secondary mt-1">上身版型不错，材质舒适，推荐。</div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    )
}
