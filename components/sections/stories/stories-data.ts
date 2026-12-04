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
    id: 'water-singida', title: 'Clean Water, Singida', category: 'water',
    location: 'Singida, Tanzania',
    excerpt: 'Families in Singida describe how they dig for water in the dry season, and what a safe water source would change for them.',
    image: UNSPLASH_IMAGES.water1,
    keywords: ['water', 'maji', 'well', 'kisima', 'thirst', 'singida', 'dry season'],
  },
  {
    id: 'education-manyara', title: 'Education, Manyara', category: 'education',
    location: 'Manyara, Tanzania',
    excerpt: 'For many children in Manyara, school is a long walk away. This film listens to students and teachers about getting an education.',
    image: UNSPLASH_IMAGES.education1,
    keywords: ['school', 'class', 'education', 'student', 'teacher', 'shule', 'elimu', 'learn', 'manyara', 'distance'],
  },
  {
    id: 'church-mondul', title: 'A Young Church in Mondul', category: 'churches',
    location: 'Mondul, Arusha',
    excerpt: 'A church that started in 2025 and is growing, told in the words of the people who gather there.',
    image: UNSPLASH_IMAGES.church1,
    keywords: ['church', 'kanisa', 'pastor', 'worship', 'congregation', 'mchungaji', 'mondul', 'believers'],
  },
  {
    id: 'healthcare-arusha', title: 'Healthcare, Arusha', category: 'healthcare',
    location: 'Arusha, Tanzania',
    excerpt: 'A film about access to healthcare in Arusha, in the voices of the people we met.',
    image: UNSPLASH_IMAGES.healthcare1,
    keywords: ['health', 'clinic', 'hospital', 'afya', 'medical', 'patient', 'mother', 'mama', 'baby'],
  },
  {
    id: 'community-arusha', title: 'Community, Arusha', category: 'community',
    location: 'Arusha, Tanzania',
    excerpt: 'A film from Arusha about a community looking after its children, including those with different needs.',
    image: UNSPLASH_IMAGES.community1,
    keywords: ['community', 'disab', 'special', 'walemavu', 'jamii', 'inclusive', 'children', 'young', 'youth'],
  },
]

export function score(title: string, keywords: string[]) {
  const t = title.toLowerCase()
  return keywords.reduce((n, k) => (t.includes(k) ? n + 1 : n), 0)
}
