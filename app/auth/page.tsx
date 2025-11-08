"use client"
import { useState } from 'react'
import { useUser } from '../../contexts/UserContext'

export default function AuthPage() {
    const { user, login, logout } = useUser()
    const [email, setEmail] = useState('')
    const [pwd, setPwd] = useState('')
    const onLogin = () => {
        if (!email) return alert('请输入邮箱')
        // 模拟邮箱登录/注册
        login(email)
    }
    return (
        <div className="container py-8 max-w-lg">
            <h1 className="h1">登录 / 注册</h1>
            {user ? (
                <div className="mt-6 border p-4">
                    <div className="text-sm text-brand-secondary">已登录：{user.email}</div>
                    <button className="btn mt-3" onClick={logout}>退出登录</button>
                </div>
            ) : (
                <div className="mt-6 space-y-3">
                    <input className="w-full border p-2" placeholder="邮箱" value={email} onChange={e => setEmail(e.target.value)} />
                    <input type="password" className="w-full border p-2" placeholder="密码" value={pwd} onChange={e => setPwd(e.target.value)} />
                    <button className="btn btn-primary w-full" onClick={onLogin}>邮箱登录</button>
                    <div className="text-center text-sm text-brand-secondary">没有账号？点击上方按钮后将自动注册。</div>
                </div>
            )}
            <div className="mt-8 space-y-2">
                <button className="btn w-full" disabled>微信登录（敬请期待）</button>
                <button className="btn w-full" disabled>支付宝登录（敬请期待）</button>
            </div>
        </div>
    )
}
