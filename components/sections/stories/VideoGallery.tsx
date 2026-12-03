import { STORY_VIDEOS } from '@/lib/foundation'
import VideoCard from './VideoCard'

async function getMeta(id: string, fallback: string) {
  try {
    const res = await fetch(
      `https://www.youtube.com/oembed?url=https://www.youtube.com/watch?v=${id}&format=json`,
      { next: { revalidate: 86400 } }
    )
    if (!res.ok) throw new Error('oembed failed')
    const j = await res.json()
    return { title: (j.title as string) || fallback, author: j.author_name as string | undefined }
  } catch {
    return { title: fallback, author: undefined }
  }
}

export default async function VideoGallery() {
  const items = await Promise.all(
    STORY_VIDEOS.map(async (v, i) => ({ id: v.id, ...(await getMeta(v.id, `Our Film ${i + 1}`)) }))
  )
  return (
    <section className="section-py bg-white" aria-labelledby="videos-heading">
      <div className="container-site flex flex-col gap-10">
        <div className="text-center max-w-2xl mx-auto">
          <p className="section-eyebrow justify-center">Watch</p>
          <h2 id="videos-heading" className="font-heading font-bold text-navy-800 text-3xl sm:text-4xl mt-2">Our Films</h2>
          <span className="gold-line mx-auto mt-4" />
          <p className="text-gray-500 mt-4">The stories we have produced so far, told with and for the communities.</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {items.map((v) => <VideoCard key={v.id} id={v.id} title={v.title} author={v.author} />)}
        </div>
      </div>
    </section>
  )
}
