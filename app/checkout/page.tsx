"use client"
import { useCart } from '../../contexts/CartContext'
import { saveOrder } from '../../lib/orders'
import { useMemo, useState } from 'react'
import { useRouter } from 'next/navigation'

export default function CheckoutPage() {
    const { items, total, clear } = useCart()
    const router = useRouter()
    const [address, setAddress] = useState('')
    const [name, setName] = useState('')
    const [phone, setPhone] = useState('')
    const [pay, setPay] = useState<'alipay' | 'wechat' | 'card'>('card')
    const disabled = useMemo(() => !address || !name || !phone || items.length === 0, [address, name, phone, items])

    const submit = () => {
        if (pay !== 'card') {
            alert('该支付方式尚未上线，敬请期待')
            return
        }
        const order = {
            id: crypto.randomUUID(),
            amount: total,
            createdAt: Date.now(),
            items: items.map(i => ({ id: i.id, name: i.name, price: i.price, qty: i.qty, size: i.size })),
            address: { full: address, name, phone }
        }
        saveOrder(order)
        clear()
        router.push('/orders')
    }

    return (
        <div className="container py-8">
            <h1 className="h1">下单结算</h1>
            <div className="mt-6 grid md:grid-cols-2 gap-8">
                <div className="space-y-4">
                    <div>
                        <div className="text-sm text-brand-secondary mb-2">收货地址</div>
                        <input className="w-full border p-2" placeholder="省市区 / 街道 / 门牌" value={address} onChange={e => setAddress(e.target.value)} />
                        <div className="grid grid-cols-2 gap-2 mt-2">
                            <input className="border p-2" placeholder="收件人" value={name} onChange={e => setName(e.target.value)} />
                            <input className="border p-2" placeholder="手机号码" value={phone} onChange={e => setPhone(e.target.value)} />
                        </div>
                    </div>
                    <div>
                        <div className="text-sm text-brand-secondary mb-2">支付方式</div>
                        <div className="space-y-2">
                            <label className="flex items-center gap-2"><input type="radio" name="pay" checked={pay === 'alipay'} onChange={() => setPay('alipay')} /> 支付宝（敬请期待）</label>
                            <label className="flex items-center gap-2"><input type="radio" name="pay" checked={pay === 'wechat'} onChange={() => setPay('wechat')} /> 微信支付（敬请期待）</label>
                            <label className="flex items-center gap-2"><input type="radio" name="pay" checked={pay === 'card'} onChange={() => setPay('card')} /> 银行卡（模拟支付）</label>
                        </div>
                    </div>
                    <button className="btn btn-primary" disabled={disabled} onClick={submit}>提交订单（模拟）</button>
                </div>
                <div>
                    <div className="text-sm text-brand-secondary mb-2">订单摘要</div>
                    <div className="border p-4">商品金额：¥ {total.toFixed(2)}<br />运费：¥ 0.00<br />应付：¥ {total.toFixed(2)}</div>
                </div>
            </div>
        </div>
    )
}
