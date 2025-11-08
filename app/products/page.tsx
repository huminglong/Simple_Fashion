import Link from 'next/link'
import Image from 'next/image'
import ComingSoon from '../../components/ComingSoon'

export default function ProductsPage() {
    return (
        <div className="container py-8">
            <div className="flex items-end justify-between">
                <h1 className="h1">全部商品</h1>
                <div className="w-64"><ComingSoon title="筛选与排序" desc="价格/尺码/风格等筛选即将上线" /></div>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6">
                {Array.from({ length: 16 }).map((_, i) => (
                    <Link key={i} href={`/products/${i + 1}`} className="card">
                        <div className="relative aspect-[3/4]">
                            <Image src={`https://picsum.photos/seed/list-${i}/800/1200`} alt={`商品${i + 1}`} fill className="object-cover" />
                        </div>
                        <div className="p-3 text-sm">
                            <div className="text-black">极简单品 {i + 1}</div>
                            <div className="text-brand-secondary mt-1">¥ {199 + i * 8}</div>
                        </div>
                    </Link>
                ))}
            </div>
        </div>
    )
}
