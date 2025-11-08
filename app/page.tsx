"use client"
import Image from 'next/image'
import Link from 'next/link'
import { useEffect, useState } from 'react'
import Carousel from '../components/Carousel'

export default function HomePage() {
    const [showWelcome, setShowWelcome] = useState(false)
    useEffect(() => {
        if (!localStorage.getItem('welcome_shown')) {
            setShowWelcome(true)
            localStorage.setItem('welcome_shown', '1')
        }
    }, [])
    return (
        <div>
            {/* Hero Banner / Carousel placeholder */}
            <section className="bg-neutral-100">
                <Carousel />
                <div className="container py-6 flex gap-3">
                    <Link className="btn btn-primary" href="/products">探索新品</Link>
                    <Link className="btn btn-outline" href="/products?tag=hot">热销尖货</Link>
                </div>
            </section>

            {/* New arrivals */}
            <section className="container py-10">
                <h2 className="h2 mb-6">新品推荐</h2>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    {Array.from({ length: 8 }).map((_, i) => (
                        <Link key={i} href={`/products/${i + 1}`} className="card">
                            <div className="relative aspect-[3/4]">
                                <Image src={`https://picsum.photos/seed/new-${i}/800/1200`} alt={`新品${i + 1}`} fill className="object-cover" />
                            </div>
                            <div className="p-3 text-sm">
                                <div className="text-black">极简衬衫 {i + 1}</div>
                                <div className="text-brand-secondary mt-1">¥ {199 + i * 10}</div>
                            </div>
                        </Link>
                    ))}
                </div>
            </section>

            {/* Hot sale */}
            <section className="container py-4 md:py-10">
                <h2 className="h2 mb-6">热销商品</h2>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    {Array.from({ length: 8 }).map((_, i) => (
                        <Link key={i} href={`/products/${i + 101}`} className="card">
                            <div className="relative aspect-[3/4] bg-neutral-100">
                                <Image src={`https://picsum.photos/seed/hot-${i}/800/1200`} alt={`热销${i + 1}`} fill className="object-cover" />
                            </div>
                            <div className="p-3 text-sm">
                                <div className="text-black">经典大衣 {i + 1}</div>
                                <div className="text-brand-secondary mt-1">¥ {399 + i * 15}</div>
                            </div>
                        </Link>
                    ))}
                </div>
            </section>
            {/* New user modal */}
            {showWelcome && (
                <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50" onClick={() => setShowWelcome(false)}>
                    <div className="bg-white p-6 max-w-sm w-full" onClick={e => e.stopPropagation()}>
                        <div className="h3">欢迎来到 FASHION CN</div>
                        <p className="p mt-2">新用户享专属体验。登录可同步购物车与订单。</p>
                        <div className="mt-4 flex gap-2">
                            <button className="btn btn-primary" onClick={() => setShowWelcome(false)}>我知道了</button>
                            <Link className="btn" href="/auth">去登录</Link>
                        </div>
                    </div>
                </div>
            )}
        </div>
    )
}
