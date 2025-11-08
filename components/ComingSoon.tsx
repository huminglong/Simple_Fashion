export default function ComingSoon({ title = '功能敬请期待', desc }: { title?: string; desc?: string }) {
    return (
        <div className="border p-6 bg-white">
            <div className="h3">{title}</div>
            {desc ? <p className="p mt-2">{desc}</p> : null}
        </div>
    )
}
