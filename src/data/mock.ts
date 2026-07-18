export interface Community {
  name: string
  icon: string
}

export const communities: Array<Community> = [
  { name: 'Fantasy Guild', icon: '🏰' },
  { name: "Writers' Corner", icon: '✍️' },
  { name: 'Worldbuilders', icon: '🗺️' },
  { name: 'Poetry Circle', icon: '📜' },
]

export interface ContinueReading {
  title: string
  author: string
  chapterLabel: string
  quote: string
  percentComplete: number
  minutesLeft: number
  coverGradient: string
}

export const continueReading: ContinueReading = {
  title: 'The Architecture of Silence',
  author: 'Elara Vaughn',
  chapterLabel: 'Chapter 4: The Void Spaces',
  quote: 'Some places are not meant to be found. They are meant to be remembered.',
  percentComplete: 45,
  minutesLeft: 12,
  coverGradient: 'linear-gradient(165deg, #2e2521 0%, #4d3e2e 60%, #6b5640 100%)',
}

export interface ReadingStreakDay {
  label: string
  active: boolean
  isToday?: boolean
}

export const readingStreak = {
  days: 14,
  week: [
    { label: 'M', active: true },
    { label: 'T', active: true },
    { label: 'W', active: true },
    { label: 'T', active: false },
    { label: 'F', active: false },
    { label: 'S', active: false },
    { label: 'S', active: true, isToday: true },
  ] as Array<ReadingStreakDay>,
}

export interface Collection {
  name: string
  count: number
}

export const collections: Array<Collection> = [
  { name: 'Phänomenology', count: 12 },
  { name: 'Design Theory', count: 8 },
  { name: 'Fiction Drafts', count: 3 },
  { name: 'Worldbuilding', count: 21 },
]

export interface FeaturedStory {
  title: string
  author: string
  genre: string
  badge?: string
  views: string
  rating: string
  comments: string
  gradient: string
}

export const featuredStories: Array<FeaturedStory> = [
  {
    title: 'Whispers of Ash and Iron',
    author: 'L. Everhart',
    genre: 'Fantasy',
    badge: 'Staff Pick',
    views: '12.8K',
    rating: '1.2K',
    comments: '233',
    gradient: 'linear-gradient(165deg, #211a16 0%, #453a32 100%)',
  },
  {
    title: 'Blooming in Winter’s End',
    author: 'Noémie Laurent',
    genre: 'Romance',
    badge: 'New Release',
    views: '8.4K',
    rating: '932',
    comments: '158',
    gradient: 'linear-gradient(165deg, #3d200d 0%, #a85923 100%)',
  },
  {
    title: 'The Balcony Witness',
    author: 'Dorian Kane',
    genre: 'Mystery',
    badge: 'Rising Star',
    views: '6.1K',
    rating: '723',
    comments: '97',
    gradient: 'linear-gradient(165deg, #171210 0%, #2e2521 100%)',
  },
  {
    title: 'Letters from Velmora',
    author: 'Amélie Roche',
    genre: 'Historical Fiction',
    views: '9.7K',
    rating: '1.1K',
    comments: '201',
    gradient: 'linear-gradient(165deg, #2e2521 0%, #6b5640 100%)',
  },
]

export interface LibraryItem {
  title: string
  author: string
  percentComplete: number
  gradient: string
}

export const libraryItems: Array<LibraryItem> = [
  {
    title: 'The Architecture of Silence',
    author: 'Elara Vaughn',
    percentComplete: 45,
    gradient: 'linear-gradient(165deg, #2e2521 0%, #4d3e2e 100%)',
  },
  {
    title: 'Redemption of Crowns',
    author: 'A. K. Morgan',
    percentComplete: 32,
    gradient: 'linear-gradient(165deg, #3d200d 0%, #84461c 100%)',
  },
  {
    title: 'Notes on Dreams and Dust',
    author: 'Juno Elrick',
    percentComplete: 67,
    gradient: 'linear-gradient(165deg, #171210 0%, #453a32 100%)',
  },
]

export interface WorldLink {
  name: string
  icon: string
}

export const exploreWorlds: Array<WorldLink> = [
  { name: 'Characters', icon: '🎭' },
  { name: 'Locations', icon: '🗺️' },
  { name: 'Organizations', icon: '🛡️' },
  { name: 'Timeline', icon: '⏳' },
]

export const quoteOfTheDay = {
  text: 'A reader lives a thousand lives before he dies. The man who never reads lives only one.',
  author: 'George R. R. Martin',
}

export const currentUser = {
  name: 'Julian',
  role: 'Author',
  initials: 'J',
}

export interface GenreFilter {
  name: string
  count: string
  checked?: boolean
}

export const genreFilters: Array<GenreFilter> = [
  { name: 'Fantasy', count: '12.4K', checked: true },
  { name: 'Dark Fantasy', count: '8.7K', checked: true },
  { name: 'Horror', count: '4.2K' },
  { name: 'Adventure', count: '7.1K' },
  { name: 'Mystery', count: '3.6K' },
]

export const tagFilters = [
  'magic',
  'vampires',
  'war',
  'dragons',
  'politics',
  'revenge',
  'gods',
  'betrayal',
  'demon',
]

export interface StatusFilter {
  name: string
  count: string
  checked?: boolean
}

export const statusFilters: Array<StatusFilter> = [
  { name: 'Ongoing', count: '18.2K', checked: true },
  { name: 'Completed', count: '4.6K' },
  { name: 'Hiatus', count: '2.1K' },
]

export interface SearchResult {
  title: string
  author: string
  verified?: boolean
  status: 'ONGOING' | 'HIATUS' | 'COMPLETED'
  updated: string
  description: string
  tags: Array<string>
  rating: string
  views: string
  chapters: string
  lists: string
  gradient: string
  badge?: string
}

export const searchResults: Array<SearchResult> = [
  {
    title: 'Whispers of Ash',
    author: 'L. Everhart',
    verified: true,
    status: 'ONGOING',
    updated: 'Updated 2h ago',
    description:
      'In a world where crowns are forged in blood and prophecy whispers through ruins, one banished heir will choose between vengeance and destiny.',
    tags: ['Dark Fantasy', 'Adventure', 'Magic', 'Revenge'],
    rating: '4.8',
    views: '2.1M',
    chapters: '68',
    lists: '412',
    gradient: 'linear-gradient(165deg, #211a16 0%, #453a32 100%)',
    badge: 'Staff Pick',
  },
  {
    title: 'The Last Heir of Valemoor',
    author: 'D. Kane',
    verified: true,
    status: 'ONGOING',
    updated: 'Updated 1d ago',
    description:
      'A prince without a kingdom. A crown that hungers. The northern realms will burn before they bow.',
    tags: ['Dark Fantasy', 'Politics', 'War', 'Royalty'],
    rating: '4.6',
    views: '1.3M',
    chapters: '52',
    lists: '298',
    gradient: 'linear-gradient(165deg, #3d200d 0%, #a85923 100%)',
  },
  {
    title: 'Beneath Crimson Skies',
    author: 'J. Thornfield',
    verified: true,
    status: 'ONGOING',
    updated: 'Updated 5h ago',
    description:
      'When the crimson moon rises, the forgotten gods awaken — and so do the monsters we tried to bury.',
    tags: ['Horror', 'Dark Fantasy', 'Gods', 'Survival'],
    rating: '4.7',
    views: '987K',
    chapters: '41',
    lists: '256',
    gradient: 'linear-gradient(165deg, #171210 0%, #2e2521 100%)',
  },
  {
    title: 'The Archivist of Souls',
    author: 'E. Vance',
    verified: true,
    status: 'HIATUS',
    updated: 'Updated 3w ago',
    description:
      'He collects what others fear to remember. But some stories are better left dead.',
    tags: ['Dark Fantasy', 'Mystery', 'Magic', 'Supernatural'],
    rating: '4.5',
    views: '652K',
    chapters: '33',
    lists: '187',
    gradient: 'linear-gradient(165deg, #2e2521 0%, #6b5640 100%)',
  },
  {
    title: 'Of Salt and Starlight',
    author: 'A. Marlowe',
    verified: false,
    status: 'ONGOING',
    updated: 'Updated 8h ago',
    description: 'The sea remembers everything. And it never forgives.',
    tags: ['Dark Fantasy', 'Adventure', 'Sea'],
    rating: '4.4',
    views: '410K',
    chapters: '28',
    lists: '134',
    gradient: 'linear-gradient(165deg, #453a32 0%, #8a7355 100%)',
  },
]

export const suggestedSearches = [
  'dark fantasy with romance',
  'secret society magic',
  'morally grey protagonist',
  'ancient ruins adventure',
  'vampires and politics',
]

export interface PopularTag {
  name: string
  count: string
}

export const popularTags: Array<PopularTag> = [
  { name: 'magic', count: '23.6K' },
  { name: 'vampires', count: '9.8K' },
  { name: 'dragons', count: '8.9K' },
  { name: 'war', count: '14.2K' },
  { name: 'politics', count: '11.7K' },
  { name: 'revenge', count: '10.3K' },
  { name: 'gods', count: '7.4K' },
  { name: 'betrayal', count: '9.1K' },
  { name: 'demon', count: '6.2K' },
  { name: 'necromancy', count: '5.8K' },
]

export const filterTips = [
  'Use multiple tags to narrow down exact themes.',
  'Try "magic" + "politics" for power struggles.',
  'Use the length filter to find quick reads or epic sagas.',
]

export const landingStats = [
  { label: 'Stories', value: '600K+' },
  { label: 'Readers', value: '2.5M+' },
  { label: 'Active writers', value: '65K+' },
  { label: 'Countries', value: '150+' },
]

export interface WeeklyStory {
  title: string
  author: string
  genre: string
  badge: string
  views: string
  rating: string
  comments: string
  gradient: string
}

export const weeklyStories: Array<WeeklyStory> = [
  {
    title: 'Whispers of Ash',
    author: 'L. Everhart',
    genre: 'Dark Fantasy',
    badge: 'Staff Pick',
    views: '12.8K',
    rating: '1.2K',
    comments: '234',
    gradient: 'linear-gradient(165deg, #211a16 0%, #453a32 100%)',
  },
  {
    title: 'The Last Heir',
    author: 'N. Laurent',
    genre: 'Epic Fantasy',
    badge: 'Rising Star',
    views: '9.6K',
    rating: '892',
    comments: '156',
    gradient: 'linear-gradient(165deg, #3d200d 0%, #84461c 100%)',
  },
  {
    title: 'Tides of Memory',
    author: 'A. K. Morgan',
    genre: 'Historical Fiction',
    badge: 'New Release',
    views: '6.1K',
    rating: '721',
    comments: '98',
    gradient: 'linear-gradient(165deg, #171210 0%, #2e2521 100%)',
  },
  {
    title: 'Between the Lies',
    author: 'D. Kane',
    genre: 'Mystery / Thriller',
    badge: 'Community Favorite',
    views: '8.4K',
    rating: '1.1K',
    comments: '201',
    gradient: 'linear-gradient(165deg, #2e2521 0%, #6b5640 100%)',
  },
]

export interface LandingWorld {
  name: string
  genre: string
  stories: number
  gradient: string
}

export const landingWorlds: Array<LandingWorld> = [
  {
    name: 'The World of Oakhaven',
    genre: 'Dark Fantasy',
    stories: 54,
    gradient: 'linear-gradient(165deg, #211a16 0%, #453a32 100%)',
  },
  {
    name: 'Eldoria',
    genre: 'Epic Fantasy',
    stories: 128,
    gradient: 'linear-gradient(165deg, #3d200d 0%, #6b5640 100%)',
  },
  {
    name: 'The Known Lands',
    genre: 'Historical',
    stories: 76,
    gradient: 'linear-gradient(165deg, #2e2521 0%, #4d3e2e 100%)',
  },
  {
    name: 'The Eternal Night',
    genre: 'Horror',
    stories: 32,
    gradient: 'linear-gradient(165deg, #171210 0%, #2e2521 100%)',
  },
]

export interface CuratedCollection {
  name: string
  description: string
  icon: string
}

export const curatedCollections: Array<CuratedCollection> = [
  {
    name: 'Hidden Gems',
    description: 'Undiscovered stories worth reading',
    icon: '💎',
  },
  {
    name: 'Epic Worlds',
    description: 'Rich universes to get lost in',
    icon: '🏰',
  },
  {
    name: 'Heartfelt Romance',
    description: 'Love stories that stay with you',
    icon: '💗',
  },
  {
    name: 'Chilling Tales',
    description: 'Dark stories for dark nights',
    icon: '🕯️',
  },
]

export interface WhyFeature {
  title: string
  description: string
}

export const whyFeatures: Array<WhyFeature> = [
  {
    title: 'Built for Storytellers',
    description: 'Powerful tools to write, organize, and bring your worlds to life.',
  },
  {
    title: 'Immersive Reading',
    description: 'A beautiful reading experience made for getting lost in stories.',
  },
  {
    title: 'Explore & Connect',
    description: 'Discover new stories, share your thoughts, and find your community.',
  },
  {
    title: 'Your World, Your Way',
    description: 'Create rich universes with characters, maps, timelines, and more.',
  },
]

export const chapterMeta = {
  storyTitle: 'The Architecture of Silence',
  author: 'Elara Vaughn',
  chapterNumber: 4,
  chapterTitle: 'The Void Spaces',
  subtitle: 'Where the plans give way to what was buried beneath them.',
  percentComplete: 42,
  minutesLeft: 12,
}

export const chapterParagraphs = [
  'The city of Marrowfen did not announce its age. It wore silence the way older things wear scars — quietly, and without apology. Renna had walked its upper terraces a hundred times, tracing the marble seams the architects had left as signatures, but she had never once gone below the working line.',
  'Today the foundry masters had sealed the eastern stairwell and would not say why. A rumor moved through the scaffolding crews faster than any order could: the void spaces had opened again, the hollow chambers the first builders swore they had filled with stone and prayer and nothing else.',
  'She found the gap behind a support wall no wider than her shoulders, and the air that came through it was older than any air had a right to be — dry, mineral, faintly ringing, as if the space itself still remembered being struck.',
]

export const chapterParagraphsAfterImage = [
  'What she found below was not rubble. It was intention — corridors cut with the same patience as the towers above, but built to hold nothing at all. Silence architecture, the old texts called it: rooms designed so that no sound, no light, no memory could survive passage through them.',
  'Renna understood, standing there, that the city above had never been the whole design. It was the visible half of a promise made twice — once in stone, and once in the deliberate absence of it.',
]

export const chapterIllustrationCaption = 'The void corridors beneath Marrowfen.'

export interface ReaderChapter {
  number: number
  title: string
  active?: boolean
}

export const readerChapters: Array<ReaderChapter> = [
  { number: 1, title: 'The Commission' },
  { number: 2, title: 'Load-Bearing Lies' },
  { number: 3, title: 'The Whispers' },
  { number: 4, title: 'The Void Spaces', active: true },
  { number: 5, title: 'Echoes in Stone' },
  { number: 6, title: 'What the Walls Kept' },
]

export const readerWorldNote = {
  title: 'World Note',
  text: 'The void spaces predate the city itself. No living architect knows who built them, or why silence was worth so much stone.',
  linkLabel: 'Explore Marrowfen',
}

export const readerQuickLinks = [
  'Marrowfen',
  'The Foundry Masters',
  'Silence Architecture',
  'The First Builders',
]

export const writersNote = {
  text: 'The foundations of Marrowfen hold more truth than its towers. What is built to be silent is still, in its way, a kind of speech.',
  author: 'Elara Vaughn',
}

export interface ChapterComment {
  name: string
  timeAgo: string
  text: string
  likes: number
}

export const chapterComments: Array<ChapterComment> = [
  {
    name: 'Liora',
    timeAgo: '2h ago',
    text: 'The atmosphere in this chapter is incredible. You can feel the city breathing.',
    likes: 18,
  },
  {
    name: 'InkScribe',
    timeAgo: '5h ago',
    text: 'I love how the mystery deepens here without giving everything away.',
    likes: 12,
  },
]

export interface Testimonial {
  quote: string
  name: string
  role: string
}

export const testimonials: Array<Testimonial> = [
  {
    quote:
      "Athenaeum isn't just a site. It's where my worlds come alive and my readers feel at home.",
    name: 'Elara Vance',
    role: 'Author',
  },
  {
    quote:
      "The best reading experience I've ever had online. It feels like stepping into another world.",
    name: 'Sophie M.',
    role: 'Reader',
  },
  {
    quote:
      "I've found a community that actually cares about stories. Athenaeum is special.",
    name: 'Kaiwen',
    role: 'Writer',
  },
]
