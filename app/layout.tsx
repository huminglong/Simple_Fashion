import './globals.css'
import type { Metadata } from 'next'
import Link from 'next/link'
import { CartProvider } from '../contexts/CartContext'
import { UserProvider } from '../contexts/UserContext'
import HeaderNav from '../components/HeaderNav'

export const metadata: Metadata = {
    title: 'FASHION CN | 女装电商',
    description: '简洁现代的中国女性服饰电商站点示例',
}

// header 已移至 client 组件

export default function RootLayout({ children }: { children: React.ReactNode }) {
    return (
        <html lang="zh-CN">
            <body>
                <UserProvider>
                    <CartProvider>
                        <HeaderNav />
                        <main className="min-h-[calc(100vh-3.5rem-200px)]">{children}</main>
                    </CartProvider>
                </UserProvider>
                <footer className="border-t border-neutral-200 mt-12">
                    <div className="container py-10 grid md:grid-cols-3 gap-6 text-sm text-brand-secondary">
                        <div>
                            <div className="font-medium text-black">关于我们</div>
                            <p className="mt-2">Zara/H&M 风格灵感的简洁女装站点</p>
                        </div>
                        <div>
                            <div className="font-medium text-black">客服</div>
                            <p className="mt-2">工作日 10:00 - 19:00</p>
                        </div>
                        <div>
                            <div className="font-medium text-black">关注</div>
                            <p className="mt-2">微信公众号：FASHION-CN</p>
                        </div>
                    </div>
                </footer>
            </body>
        </html>
    )
}
