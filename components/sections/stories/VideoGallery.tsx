'use client'

import { useState } from 'react'
import { Play } from 'lucide-react'
import { STORY_VIDEOS } from '@/lib/foundation'

function VideoCard({ id, title }: { id: string; title: string }) {
  const [playing, setPlaying] = useState(false)
  return (
    <div className="rounded-2xl overflow-hidden bg-white border border-gray-100 shadow-card">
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
          <button onClick={() => setPlaying(true)} className="group absolute inset-0 w-full h-full" aria-label={`Play ${title}`}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={`https://img.youtube.com/vi/${id}/hqdefault.jpg`} alt={title} className="w-full h-full object-cover" loading="lazy" />
            <span className="absolute inset-0 bg-navy-800/30 group-hover:bg-navy-800/10 transition-colors" />
            <span className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex items-center justify-center w-16 h-16 rounded-full bg-gold-400 shadow-lg">
              <Play size={24} className="fill-navy-800 text-navy-800 ml-1" />
            </span>
          </button>
        )}
      </div>
      <div className="p-4 flex items-center justify-between gap-3">
        <h3 className="font-heading font-semibold text-navy-800 text-sm">{title}</h3>
        <a href={`https://www.youtube.com/watch?v=${id}`} target="_blank" rel="noopener noreferrer"
           className="text-xs font-semibold text-gold-400 hover:underline">Watch on YouTube</a>
      </div>
    </div>
  )
}

export default function VideoGallery() {
  return (
    <section className="section-py bg-white" aria-labelledby="videos-heading">
      <div className="container-site flex flex-col gap-10">
        <div className="text-center max-w-2xl mx-auto">
          <p className="section-eyebrow justify-center">Watch</p>
          <h2 id="videos-heading" className="font-heading font-bold text-navy-800 text-3xl mt-2">Our Films</h2>
          <p className="text-gray-500 mt-3">The stories we have produced so far, told by the communities themselves.</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {STORY_VIDEOS.map((v) => <VideoCard key={v.id} id={v.id} title={v.title} />)}
        </div>
      </div>
    </section>
  )
}
