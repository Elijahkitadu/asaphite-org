'use client'

import { useState } from 'react'
import { Play, ExternalLink } from 'lucide-react'

export default function VideoCard({ id, title, author }: { id: string; title: string; author?: string }) {
  const [playing, setPlaying] = useState(false)
  return (
    <article className="group flex flex-col rounded-2xl overflow-hidden bg-white border border-gray-100 shadow-card hover:shadow-card-hover hover:-translate-y-1 transition-all duration-300">
      <div className="relative aspect-video bg-navy-800">
        {playing ? (
          <iframe
            className="absolute inset-0 w-full h-full"
            src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`}
            title={title}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; picture-in-picture"
            allowFullScreen
          />
        ) : (
          <button onClick={() => setPlaying(true)} className="absolute inset-0 w-full h-full" aria-label={`Play ${title}`}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={`https://img.youtube.com/vi/${id}/hqdefault.jpg`} alt={title} loading="lazy"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
            <span className="absolute inset-0 bg-gradient-to-t from-navy-800/80 via-navy-800/10 to-transparent" />
            <span className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex items-center justify-center w-16 h-16 rounded-full bg-gold-400 shadow-lg group-hover:scale-110 transition-transform duration-300">
              <Play size={24} className="fill-navy-800 text-navy-800 ml-1" />
            </span>
          </button>
        )}
      </div>
      <div className="flex flex-col gap-2 p-5">
        <h3 className="font-heading font-semibold text-navy-800 leading-snug line-clamp-2">{title}</h3>
        <div className="flex items-center justify-between text-xs text-gray-400">
          <span>{author || 'The Asaphites Foundation'}</span>
          <a href={`https://www.youtube.com/watch?v=${id}`} target="_blank" rel="noopener noreferrer"
            className="inline-flex items-center gap-1 font-semibold text-gold-500 hover:underline">
            YouTube <ExternalLink size={11} />
          </a>
        </div>
      </div>
    </article>
  )
}
