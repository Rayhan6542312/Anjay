import Link from 'next/link'
import { prisma } from '@/lib/prisma'

export const dynamic = 'force-dynamic'

export default async function ProjectsPage() {
  const projects = await prisma.project.findMany({
    where: { status: 'published' },
    orderBy: [{ featured: 'desc' }, { order: 'asc' }]
  })

  return (
    <main className="max-w-container mx-auto px-6 py-16">
      <div className="mb-10 flex items-end justify-between">
        <div>
          <p className="text-xs font-mono text-accent uppercase mb-2">/projects</p>
          <h1 className="text-4xl font-black">Semua Projects</h1>
        </div>
        <Link href="/" className="text-xs font-mono text-muted hover:text-ink">&larr; Kembali</Link>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {projects.map((p) => (
          <Link key={p.id} href={`/projects/${p.slug}`} className="bg-surface border border-border rounded-xl overflow-hidden hover:border-accent transition-colors">
            <div className="relative aspect-[16/10] bg-surface2">
              <img src={p.coverImage} alt={p.title} className="w-full h-full object-cover" />
              <span className="absolute top-3 left-3 px-2 py-0.5 text-[10px] font-mono uppercase rounded bg-bg/85 border border-border">{p.category}</span>
            </div>
            <div className="p-4">
              <h2 className="font-bold text-ink">{p.title}</h2>
              <p className="text-xs text-muted mt-1">{p.subtitle}</p>
            </div>
          </Link>
        ))}
      </div>
    </main>
  )
}
