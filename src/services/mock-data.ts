import type {
  BreathingPattern,
  Category,
  Instructor,
  Meditation,
  SleepStory,
  SubscriptionPlan,
  User,
} from '@/types'

export const instructors: Instructor[] = [
  {
    id: '1',
    name: 'Elena Rivers',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&h=200&fit=crop&crop=face',
    bio: 'Mindfulness teacher with 15 years of meditation practice.',
  },
  {
    id: '2',
    name: 'Marcus Chen',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&h=200&fit=crop&crop=face',
    bio: 'Sleep specialist and narrative storyteller.',
  },
  {
    id: '3',
    name: 'Sofia Laurent',
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&h=200&fit=crop&crop=face',
    bio: 'Breathwork coach and yoga instructor.',
  },
  {
    id: '4',
    name: 'James Okonkwo',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&h=200&fit=crop&crop=face',
    bio: 'Focus and productivity meditation guide.',
  },
]

const demoAudio =
  'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3'

export const meditations: Meditation[] = [
  {
    id: 'med-1',
    title: 'Morning Clarity',
    description:
      'Begin your day with gentle awareness. This session guides you through body scanning and intention setting for a centered, focused morning.',
    duration: 600,
    category: 'meditation',
    instructor: instructors[0]!,
    artwork: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&h=800&fit=crop',
    audioUrl: demoAudio,
    trending: true,
    featured: true,
    tags: ['morning', 'beginner', 'awareness'],
    progress: 45,
  },
  {
    id: 'med-2',
    title: 'Deep Ocean Calm',
    description:
      'Drift into profound relaxation with wave-inspired breathing and visualization techniques that melt away tension.',
    duration: 900,
    category: 'stress',
    instructor: instructors[0]!,
    artwork: 'https://images.unsplash.com/photo-1439066615861-d1af74d74000?w=800&h=800&fit=crop',
    audioUrl: demoAudio,
    trending: true,
    tags: ['stress', 'relaxation', 'visualization'],
  },
  {
    id: 'med-3',
    title: 'Anxiety Release',
    description:
      'A compassionate practice for moments of overwhelm. Learn to observe anxious thoughts without judgment.',
    duration: 720,
    category: 'anxiety',
    instructor: instructors[2]!,
    artwork: 'https://images.unsplash.com/photo-1518495973542-4542c06a5843?w=800&h=800&fit=crop',
    audioUrl: demoAudio,
    featured: true,
    tags: ['anxiety', 'compassion', 'grounding'],
  },
  {
    id: 'med-4',
    title: 'Focus Flow State',
    description:
      'Enter a state of deep concentration with rhythmic breathing and ambient soundscapes designed for productivity.',
    duration: 1200,
    category: 'focus',
    instructor: instructors[3]!,
    artwork: 'https://images.unsplash.com/photo-1519681393784-d120267933ba?w=800&h=800&fit=crop',
    audioUrl: demoAudio,
    trending: true,
    tags: ['focus', 'productivity', 'deep work'],
  },
  {
    id: 'med-5',
    title: 'Body Scan Relaxation',
    description:
      'Progressive relaxation from head to toe. Perfect for winding down after a long day.',
    duration: 1080,
    category: 'meditation',
    instructor: instructors[0]!,
    artwork: 'https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?w=800&h=800&fit=crop',
    audioUrl: demoAudio,
    tags: ['body scan', 'relaxation', 'evening'],
    progress: 20,
  },
  {
    id: 'med-6',
    title: 'Loving Kindness',
    description:
      'Cultivate compassion for yourself and others through this heart-opening metta meditation practice.',
    duration: 840,
    category: 'mindfulness',
    instructor: instructors[2]!,
    artwork: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=800&h=800&fit=crop',
    audioUrl: demoAudio,
    tags: ['compassion', 'heart', 'metta'],
  },
  {
    id: 'med-7',
    title: 'Forest Bathing',
    description:
      'Immerse yourself in the sensory experience of a ancient forest through guided imagery and nature sounds.',
    duration: 960,
    category: 'mindfulness',
    instructor: instructors[0]!,
    artwork: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=800&h=800&fit=crop',
    audioUrl: demoAudio,
    featured: true,
    tags: ['nature', 'visualization', 'grounding'],
  },
  {
    id: 'med-8',
    title: 'Quick Reset',
    description: 'A 5-minute pause to recenter during a busy day. Breathe, release, and return refreshed.',
    duration: 300,
    category: 'stress',
    instructor: instructors[3]!,
    artwork: 'https://images.unsplash.com/photo-1501854140801-50d01698950b?w=800&h=800&fit=crop',
    audioUrl: demoAudio,
    tags: ['quick', 'reset', 'micro'],
  },
]

export const sleepStories: SleepStory[] = [
  {
    id: 'sleep-1',
    title: 'Moonlit Meadow',
    description: 'Wander through a serene meadow under a full moon, where fireflies dance and gentle breezes whisper.',
    duration: 1800,
    category: 'Nature',
    narrator: 'Marcus Chen',
    artwork: 'https://images.unsplash.com/photo-1419242902214-272b3f66ee7a?w=800&h=800&fit=crop',
    audioUrl: demoAudio,
    featured: true,
    content:
      'The meadow stretches before you, silvered by moonlight. Each step is soft on the dew-kissed grass...',
  },
  {
    id: 'sleep-2',
    title: 'The Lighthouse Keeper',
    description: 'A gentle tale of solitude and peace on a remote coastal lighthouse.',
    duration: 2100,
    category: 'Fiction',
    narrator: 'Elena Rivers',
    artwork: 'https://images.unsplash.com/photo-1505142468610-359e7d316be0?w=800&h=800&fit=crop',
    audioUrl: demoAudio,
    featured: true,
  },
  {
    id: 'sleep-3',
    title: 'Rain on the Window',
    description: 'Listen to the soothing rhythm of rain while a calm voice guides you to rest.',
    duration: 1500,
    category: 'ASMR',
    narrator: 'Sofia Laurent',
    artwork: 'https://images.unsplash.com/photo-1428592956491-177a7742914c?w=800&h=800&fit=crop',
    audioUrl: demoAudio,
  },
  {
    id: 'sleep-4',
    title: 'Starlight Journey',
    description: 'Float among the stars on a cosmic voyage designed to lull you into deep sleep.',
    duration: 2400,
    category: 'Fantasy',
    narrator: 'Marcus Chen',
    artwork: 'https://images.unsplash.com/photo-1419242902214-272b3f66ee7a?w=800&h=800&fit=crop',
    audioUrl: demoAudio,
  },
  {
    id: 'sleep-5',
    title: 'Mountain Cabin',
    description: 'Cozy up by a crackling fire in a remote mountain retreat.',
    duration: 1920,
    category: 'Nature',
    narrator: 'James Okonkwo',
    artwork: 'https://images.unsplash.com/photo-1518780664697-55e3ad933164?w=800&h=800&fit=crop',
    audioUrl: demoAudio,
  },
]

export const breathingPatterns: BreathingPattern[] = [
  {
    id: 'breath-1',
    name: 'Calm Balance',
    description: 'Equal inhale and exhale for steady calm',
    inhale: 4,
    hold: 0,
    exhale: 4,
    cycles: 8,
  },
  {
    id: 'breath-2',
    name: 'Box Breathing',
    description: 'Used by athletes and Navy SEALs for focus',
    inhale: 4,
    hold: 4,
    exhale: 4,
    holdAfter: 4,
    cycles: 6,
  },
  {
    id: 'breath-3',
    name: 'Relaxing 4-7-8',
    description: 'Deep relaxation technique for sleep',
    inhale: 4,
    hold: 7,
    exhale: 8,
    cycles: 4,
  },
  {
    id: 'breath-4',
    name: 'Energizing Breath',
    description: 'Quick breaths to boost alertness',
    inhale: 2,
    hold: 0,
    exhale: 2,
    cycles: 12,
  },
]

export const subscriptionPlans: SubscriptionPlan[] = [
  {
    id: 'free',
    name: 'Free',
    price: 0,
    interval: 'month',
    features: [
      '5 meditations per month',
      'Basic breathing exercises',
      'Limited sleep stories',
      'Community access',
    ],
  },
  {
    id: 'premium-monthly',
    name: 'Premium',
    price: 12.99,
    interval: 'month',
    popular: true,
    features: [
      'Unlimited meditations',
      'Full sleep story library',
      'All breathing patterns',
      'Focus music & soundscapes',
      'Offline downloads',
      'Progress tracking',
      'Ad-free experience',
    ],
  },
  {
    id: 'premium-yearly',
    name: 'Premium Annual',
    price: 69.99,
    interval: 'year',
    features: [
      'Everything in Premium',
      'Save 55% annually',
      'Exclusive masterclasses',
      'Personalized recommendations',
      'Family sharing (up to 5)',
      'Priority support',
    ],
  },
]

export const mockUser: User = {
  id: 'user-1',
  name: 'Alex Morgan',
  email: 'demo@serenity.app',
  avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=200&h=200&fit=crop&crop=face',
  isPremium: false,
  joinedAt: '2025-06-15',
}

export const categories: { id: Category | 'all'; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'meditation', label: 'Meditation' },
  { id: 'sleep', label: 'Sleep' },
  { id: 'focus', label: 'Focus' },
  { id: 'stress', label: 'Stress Relief' },
  { id: 'anxiety', label: 'Anxiety' },
  { id: 'mindfulness', label: 'Mindfulness' },
  { id: 'breathing', label: 'Breathing' },
]

export const sleepCategories = ['All', 'Nature', 'Fiction', 'ASMR', 'Fantasy']
