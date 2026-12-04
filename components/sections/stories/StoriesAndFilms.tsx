import { STORY_VIDEOS } from '@/lib/foundation'
import { STORIES, score, type StoryItem } from './stories-data'
import StoriesExplorer from './StoriesExplorer'

async function getMeta(id: string, fallback: string) {
  try {
    const res = await fetch(
      `https://www.youtube.com/oembed?url=https://www.youtube.com/watch?v=${id}&format=json`,
      { next: { revalidate: 86400 } }
    )
    if (!res.ok) throw new Error('oembed failed')
    const j = await res.json()
    return { title: (j.title as string) || fallback, author: (j.author_name as string) || '' }
  } catch {
    return { title: fallback, author: '' }
  }
}

export default async function StoriesAndFilms() {
  const videos = await Promise.all(
    STORY_VIDEOS.map(async (v, i) => ({ id: v.id, ...(await getMeta(v.id, `Our Film ${i + 1}`)), forced: (v as { story?: string }).story }))
  )

  const items: StoryItem[] = STORIES.map((s) => ({ ...s }))
  const used = new Set<string>()

  for (const v of videos) {
    if (!v.forced) continue
    const s = items.find((x) => x.id === v.forced)
    if (s && !s.videoId) { s.videoId = v.id; used.add(v.id) }
  }

  const pairs: { vi: number; si: number; sc: number }[] = []
  videos.forEach((v, vi) => {
    if (used.has(v.id)) return
    items.forEach((s, si) => {
      const sc = score(v.title, s.keywords)
      if (sc > 0 && !s.videoId) pairs.push({ vi, si, sc })
    })
  })
  pairs.sort((a, b) => b.sc - a.sc)
  for (const p of pairs) {
    const v = videos[p.vi]
    const s = items[p.si]
    if (used.has(v.id) || s.videoId) continue
    s.videoId = v.id
    used.add(v.id)
  }

  const extra: StoryItem[] = videos
    .filter((v) => !used.has(v.id))
    .map((v) => ({
      id: v.id,
      title: v.title,
      category: 'community',
      location: 'Tanzania',
      excerpt: v.author ? `A film by ${v.author}.` : 'A film by The Asaphites Foundation.',
      image: STORIES[0].image,
      videoId: v.id,
      keywords: [],
    }))

  const withFilm = [...items.filter((s) => s.videoId), ...extra]
  const writtenOnly = items.filter((s) => !s.videoId)

  return (
    <StoriesExplorer
      items={[...withFilm, ...writtenOnly].map((s) => ({
        id: s.id, title: s.videoId ? (videos.find((v) => v.id === s.videoId)?.title || s.title) : s.title, category: s.category, location: s.location,
        excerpt: s.excerpt, image: s.image, videoId: s.videoId,
        videoTitle: s.videoId ? videos.find((v) => v.id === s.videoId)?.title : undefined,
        isFilmOnly: extra.some((e) => e.id === s.id),
      }))}
    />
  )
}
