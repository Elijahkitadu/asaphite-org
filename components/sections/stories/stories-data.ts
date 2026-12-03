import { UNSPLASH_IMAGES } from '@/lib/constants'

export type StoryItem = {
  id: string
  title: string
  category: string
  location: string
  excerpt: string
  image: string
  videoId?: string
  keywords: string[]
}

export const CATEGORIES = [
  { id: 'all',        label: 'All Stories' },
  { id: 'water',      label: 'Water'       },
  { id: 'education',  label: 'Education'   },
  { id: 'healthcare', label: 'Healthcare'  },
  { id: 'churches',   label: 'Churches'    },
  { id: 'community',  label: 'Community'   },
]

export const STORIES: StoryItem[] = [
  {
    id: 'village-walks-for-water', title: 'The Village That Walks for Water', category: 'water',
    location: 'Dodoma, Tanzania',
    excerpt: 'Every morning before sunrise, families in this village begin a two-hour walk for water that is not even clean. This was our first film.',
    image: UNSPLASH_IMAGES.water1,
    keywords: ['water', 'maji', 'well', 'kisima', 'thirst', 'dodoma', 'walk'],
  },
  {
    id: 'classroom-without-walls', title: 'A Classroom Without Walls', category: 'education',
    location: 'Dodoma Region, Tanzania',
    excerpt: 'Sixty children, twelve desks, and a teacher who has not been paid in three months. A short film about what learning looks like here.',
    image: UNSPLASH_IMAGES.education1,
    keywords: ['school', 'class', 'education', 'student', 'teacher', 'shule', 'elimu', 'children', 'learn'],
  },
  {
    id: 'church-that-stays', title: 'The Church That Stays', category: 'churches',
    location: 'Dar es Salaam, Tanzania',
    excerpt: 'In a neighbourhood most people have given up on, one small church has quietly been feeding, teaching, and sheltering its community for years.',
    image: UNSPLASH_IMAGES.church1,
    keywords: ['church', 'kanisa', 'pastor', 'worship', 'congregation', 'mchungaji'],
  },
  {
    id: 'mothers-who-wait', title: 'Mothers Who Wait', category: 'healthcare',
    location: 'Morogoro, Tanzania',
    excerpt: 'The nearest clinic is four hours away. When a baby comes early, you wait and you pray. A film about maternal health in rural Tanzania.',
    image: UNSPLASH_IMAGES.healthcare1,
    keywords: ['health', 'mother', 'clinic', 'hospital', 'afya', 'mama', 'baby', 'maternal', 'medical'],
  },
  {
    id: 'young-builders', title: 'The Young Builders of Mwanza', category: 'community',
    location: 'Mwanza, Tanzania',
    excerpt: 'A group of young people in Mwanza decided not to wait for someone else to fix their neighbourhood. This is what they built.',
    image: UNSPLASH_IMAGES.community1,
    keywords: ['young', 'youth', 'build', 'vijana', 'mwanza', 'neighbourhood', 'neighborhood'],
  },
  {
    id: 'women-of-the-well', title: 'Women of the Well', category: 'water',
    location: 'Singida, Tanzania',
    excerpt: 'In Singida, it has always been the women who carry the water. This film follows three of them through one ordinary, exhausting day.',
    image: UNSPLASH_IMAGES.water2,
    keywords: ['women', 'wanawake', 'singida', 'well', 'carry'],
  },
]

export function score(title: string, keywords: string[]) {
  const t = title.toLowerCase()
  return keywords.reduce((n, k) => (t.includes(k) ? n + 1 : n), 0)
}
