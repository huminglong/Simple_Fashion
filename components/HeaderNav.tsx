"use client"
import Link from 'next/link'
import { useCart } from '../contexts/CartContext'

export default function HeaderNav() {
    const { items } = useCart()
    const count = items.reduce((s, i) => s + i.qty, 0)
    return (
        <header className="border-b border-neutral-200">
            <div className="container flex h-14 items-center justify-between">
                <Link href="/" className="font-semibold tracking-wider">FASHION CN</Link>
                <nav className="flex items-center gap-4 text-sm">
                    <Link href="/products">商品</Link>
                    <Link href="/cart">购物车{count ? `(${count})` : ''}</Link>
                    <Link href="/orders">订单</Link>
                    <Link href="/contact">联系</Link>
                    <Link href="/auth">登录/注册</Link>
                </nav>
            </div>
        </header>
    )
}
