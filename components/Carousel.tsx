"use client"
import Image from 'next/image'
import { useEffect, useState } from 'react'
import { ChevronLeftIcon, ChevronRightIcon } from '@heroicons/react/24/outline'

const slides = [
    {
        id: 1,
        img: 'https://images.unsplash.com/photo-1520975922139-95c67f1e5f33?q=80&w=1600&auto=format&fit=crop',
        title: '新季上新',
        desc: '黑白灰为基底，点缀米色/深蓝'
    },
    {
        id: 2,
        img: 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?q=80&w=1600&auto=format&fit=crop',
        title: '极简通勤',
        desc: '舒适与剪裁平衡'
    },
    {
        id: 3,
        img: 'https://images.unsplash.com/photo-1515378791036-0648a3ef77b2?q=80&w=1600&auto=format&fit=crop',
        title: '周末休闲',
        desc: '自然流畅的互动体验'
    }
]

export default function Carousel() {
    const [idx, setIdx] = useState(0)
    useEffect(() => {
        const t = setInterval(() => setIdx(i => (i + 1) % slides.length), 5000)
        return () => clearInterval(t)
    }, [])
    const prev = () => setIdx((idx - 1 + slides.length) % slides.length)
    const next = () => setIdx((idx + 1) % slides.length)
    return (
        <div className="relative">
            <div className="relative h-64 md:h-96 overflow-hidden">
                {slides.map((s, i) => (
                    <div key={s.id} className={`absolute inset-0 transition-opacity duration-700 ${i === idx ? 'opacity-100' : 'opacity-0'}`}>
                        <Image src={s.img} alt={s.title} fill className="object-cover" />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                        <div className="absolute bottom-6 left-6 text-white">
                            <div className="text-2xl md:text-4xl font-semibold">{s.title}</div>
                            <div className="mt-1 text-sm md:text-base opacity-90">{s.desc}</div>
                        </div>
                    </div>
                ))}
            </div>
            <button aria-label="上一张" onClick={prev} className="absolute left-2 top-1/2 -translate-y-1/2 btn text-white border-white/60 bg-black/30 hover:bg-black/50">
                <ChevronLeftIcon className="h-5 w-5" />
            </button>
            <button aria-label="下一张" onClick={next} className="absolute right-2 top-1/2 -translate-y-1/2 btn text-white border-white/60 bg-black/30 hover:bg-black/50">
                <ChevronRightIcon className="h-5 w-5" />
            </button>
            <div className="absolute bottom-2 left-1/2 -translate-x-1/2 flex gap-2">
                {slides.map((_, i) => (
                    <span key={i} className={`h-1.5 w-6 ${i === idx ? 'bg-white' : 'bg-white/50'}`} />
                ))}
            </div>
        </div>
    )
}
