'use client'

import { useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { MapPin, Play, ArrowRight, ExternalLink } from 'lucide-react'
import CategoryBadge from '@/components/shared/CategoryBadge'
import { CATEGORIES } from './stories-data'
import { cn } from '@/lib/utils'

type Item = {
  id: string; title: string; category: string; location: string; excerpt: string
  image: string; videoId?: string; videoTitle?: string; isFilmOnly?: boolean
}

function Card({ item }: { item: Item }) {
  const [playing, setPlaying] = useState(false)
  const hasFilm = !!item.videoId

  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-card transition-all duration-300 hover:-translate-y-1 hover:shadow-card-hover">
      <div className="relative aspect-video overflow-hidden bg-navy-800">
        {hasFilm && playing ? (
          <iframe
            className="absolute inset-0 h-full w-full"
            src={`https://www.youtube-nocookie.com/embed/${item.videoId}?autoplay=1&rel=0`}
            title={item.videoTitle || item.title}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; picture-in-picture"
            allowFullScreen
          />
        ) : hasFilm ? (
          <button onClick={() => setPlaying(true)} className="absolute inset-0 h-full w-full" aria-label={`Play ${item.title}`}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={`https://img.youtube.com/vi/${item.videoId}/hqdefault.jpg`} alt={item.title} loading="lazy"
              className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
            <span className="absolute inset-0 bg-gradient-to-t from-navy-800/80 via-navy-800/10 to-transparent" />
            <span className="absolute left-1/2 top-1/2 flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-gold-400 shadow-lg transition-transform duration-300 group-hover:scale-110">
              <Play size={24} className="ml-1 fill-navy-800 text-navy-800" />
            </span>
          </button>
        ) : (
          <Link href={`/stories/${item.id}`} className="absolute inset-0 block">
            <Image src={item.image} alt={item.title} fill sizes="(max-width:640px) 100vw, (max-width:1024px) 50vw, 33vw"
              className="object-cover transition-transform duration-700 group-hover:scale-105" />
            <span className="absolute inset-0 bg-gradient-to-t from-navy-800/70 to-transparent" />
          </Link>
        )}
        <div className="pointer-events-none absolute left-3 top-3 flex items-center gap-2">
          <CategoryBadge category={item.category} />
          {hasFilm && (
            <span className="inline-flex items-center gap-1 rounded-full bg-navy-800/80 px-2.5 py-1 text-[10px] font-semibold font-heading text-white">
              <Play size={9} className="fill-white" /> Film
            </span>
          )}
        </div>
      </div>

      <div className="flex flex-1 flex-col gap-3 p-5">
        <span className="flex items-center gap-1 text-xs text-gray-400"><MapPin size={11} />{item.location}</span>
        <h3 className="font-heading font-semibold leading-snug text-navy-800 line-clamp-2">{item.title}</h3>
        <p className="flex-1 text-sm leading-relaxed text-gray-500 line-clamp-3">{item.excerpt}</p>
        {hasFilm ? (
          <div className="mt-auto flex items-center justify-between text-sm font-semibold font-heading">
            <button onClick={() => setPlaying(true)} className="inline-flex items-center gap-2 text-gold-500 hover:gap-3 transition-all">
              Watch film <ArrowRight size={14} />
            </button>
            <a href={`https://www.youtube.com/watch?v=${item.videoId}`} target="_blank" rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-xs text-gray-400 hover:text-navy-800">
              YouTube <ExternalLink size={11} />
            </a>
          </div>
        ) : (
          <Link href={`/stories/${item.id}`} className="mt-auto inline-flex items-center gap-2 text-sm font-semibold font-heading text-gold-500 hover:gap-3 transition-all">
            Read story <ArrowRight size={14} />
          </Link>
        )}
      </div>
    </article>
  )
}

export default function StoriesExplorer({ items }: { items: Item[] }) {
  const [active, setActive] = useState('all')
  const [onlyFilms, setOnlyFilms] = useState(false)
  const filtered = items.filter((i) => (active === 'all' || i.category === active) && (!onlyFilms || i.videoId))

  return (
    <section className="section-py bg-background" aria-label="Stories and films">
      <div className="container-site flex flex-col gap-10">
        <div className="flex flex-wrap items-center justify-center gap-2" role="group" aria-label="Filter stories">
          {CATEGORIES.map((c) => (
            <button key={c.id} onClick={() => setActive(c.id)} aria-pressed={active === c.id}
              className={cn('rounded-full border px-4 py-2 text-sm font-semibold font-heading transition-all duration-200',
                active === c.id ? 'border-navy-800 bg-navy-800 text-white' : 'border-gray-200 bg-white text-gray-500 hover:border-navy-800 hover:text-navy-800')}>
              {c.label}
            </button>
          ))}
          <button onClick={() => setOnlyFilms((v) => !v)} aria-pressed={onlyFilms}
            className={cn('inline-flex items-center gap-1.5 rounded-full border px-4 py-2 text-sm font-semibold font-heading transition-all duration-200',
              onlyFilms ? 'border-gold-400 bg-gold-400 text-navy-800' : 'border-gold-400/50 bg-white text-gold-500 hover:bg-gold-400/10')}>
            <Play size={12} className={onlyFilms ? 'fill-navy-800' : 'fill-gold-500'} /> Films only
          </button>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3" aria-live="polite">
          {filtered.map((item) => <Card key={item.id} item={item} />)}
        </div>

        <p className="text-center text-sm text-gray-400">
          Two more films, from Arusha and Iringa, are on the way. Follow us on YouTube and Instagram to see them first.
        </p>

        {filtered.length === 0 && (
          <div className="py-20 text-center text-gray-400">
            <p className="font-heading text-lg">Nothing here yet.</p>
            <p className="mt-2 text-sm">We are working on it. Check back soon.</p>
          </div>
        )}
      </div>
    </section>
  )
}
