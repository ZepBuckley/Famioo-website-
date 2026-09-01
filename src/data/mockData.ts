import { TaskItem, FamilyPoll, CalendarEventItem, ChatMessage, Testimonial, FamilyMember } from '../types';

export const INITIAL_MEMBERS: FamilyMember[] = [
  {
    id: "mem-sarah",
    name: "Sarah Smith",
    role: "Mom & Family Admin",
    status: "online",
    statusText: "Active now",
    avatarUrl: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=200&q=80",
    avatarText: "Sarah",
    avatarBg: "#E5EFE6",
    avatarColor: "#3D5A42",
  },
  {
    id: "mem-david",
    name: "David Smith",
    role: "Dad",
    status: "away",
    statusText: "At Studio 2",
    avatarUrl: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=200&q=80",
    avatarText: "David",
    avatarBg: "#E8EDF2",
    avatarColor: "#2D4B66",
  },
  {
    id: "mem-maya",
    name: "Maya Smith",
    role: "Daughter (10)",
    status: "online",
    statusText: "Piano practice",
    avatarUrl: "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=200&q=80",
    avatarText: "Maya",
    avatarBg: "#FEF3C7",
    avatarColor: "#B45309",
  },
  {
    id: "mem-sam",
    name: "Sam Smith",
    role: "Son (6)",
    status: "online",
    statusText: "Playing LEGOs",
    avatarUrl: "https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?auto=format&fit=crop&w=200&q=80",
    avatarText: "Sam",
    avatarBg: "#F7EBE6",
    avatarColor: "#8A4F44",
  },
  {
    id: "mem-grandma",
    name: "Grandma Rose",
    role: "Grandmother",
    status: "online",
    statusText: "In the garden",
    avatarUrl: "https://images.unsplash.com/photo-1581579438747-1dc8d17bbce4?auto=format&fit=crop&w=200&q=80",
    avatarText: "Rose",
    avatarBg: "#F3E8FF",
    avatarColor: "#6B21A8",
  },
];

export const INITIAL_TASKS: TaskItem[] = [
  {
    id: '1',
    title: 'Laundry',
    time: "Let's get a head start · 8am",
    assignee: 'SAM',
    assigneeColor: '#5A7A61',
    completed: true,
  },
  {
    id: '2',
    title: 'Pack library books',
    time: 'Due for return at 4pm',
    assignee: 'MAYA',
    assigneeColor: '#D97706',
    completed: false,
  },
  {
    id: '3',
    title: 'Water the kitchen herbs',
    time: 'Evening routine',
    assignee: 'SARAH',
    assigneeColor: '#416448',
    completed: false,
  },
];

export const INITIAL_POLL: FamilyPoll = {
  question: "What's for dinner?",
  totalVotes: 4,
  options: [
    { id: 'kitchen', label: '🍳 Cook at Home', votes: 2, votedByMe: true },
    { id: 'takeaway', label: '🥡 Friday Takeaway', votes: 2, votedByMe: false },
  ],
};

export const INITIAL_CALENDAR_PLANS: CalendarEventItem[] = [
  {
    id: "ev-1",
    date: "24",
    time: "08:15",
    title: "School drop-off",
    detail: "Everyone · Willow Street entrance",
    color: "sage",
    iconType: "users",
  },
  {
    id: "ev-2",
    date: "24",
    time: "15:30",
    title: "Maya · piano lesson",
    detail: "Studio 2 · brings sheet music book",
    color: "coral",
    iconType: "sparkles",
  },
  {
    id: "ev-3",
    date: "24",
    time: "18:00",
    title: "Make dinner together",
    detail: "Sam & Sarah at home · taco night",
    color: "olive",
    iconType: "utensils",
  },
  {
    id: "ev-4",
    date: "26",
    time: "10:00",
    title: "Saturday Soccer Game",
    detail: "West Park Field 3 · bring orange slices",
    color: "blue",
    iconType: "sparkles",
  },
  {
    id: "ev-5",
    date: "28",
    time: "11:30",
    title: "Sunday Lunch at Grandma's",
    detail: "Grandma Rose's house · roast dinner",
    color: "rose",
    iconType: "heart",
  },
];

export const INITIAL_CHAT: ChatMessage[] = [
  {
    id: 'msg-1',
    sender: 'Sarah (Mom)',
    senderId: 'mem-sarah',
    senderRole: 'Mom',
    avatar: 'S',
    avatarUrl: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=200&q=80',
    avatarBg: '#E5EFE6',
    avatarColor: '#3D5A42',
    time: '8:02 AM',
    text: 'Good morning everyone! ☀️ Quick reminder: Maya has piano at 3:30 today and Sam has library books due.',
    reactions: [{ emoji: '❤️', count: 3, userReacted: true }],
    isMe: false,
  },
  {
    id: 'msg-2',
    sender: 'David (Dad)',
    senderId: 'mem-david',
    senderRole: 'Dad',
    avatar: 'D',
    avatarUrl: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=200&q=80',
    avatarBg: '#E8EDF2',
    avatarColor: '#2D4B66',
    time: '8:10 AM',
    text: "I'll do the school drop-off and pickup for Maya after my 2:00 PM meeting. All sorted! 🙌",
    reactions: [{ emoji: '👍', count: 2, userReacted: false }],
    isMe: false,
  },
  {
    id: 'msg-3',
    sender: 'Sarah (Mom)',
    senderId: 'mem-sarah',
    senderRole: 'Mom',
    avatar: 'S',
    avatarUrl: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=200&q=80',
    avatarBg: '#E5EFE6',
    avatarColor: '#3D5A42',
    time: '10:35 AM',
    text: 'Look who took 5 entire steps across the living room all by himself this morning! 🎉',
    photoUrl: 'https://images.unsplash.com/photo-1505394033641-40c6ad1178d7?auto=format&fit=crop&w=800&q=80',
    reactions: [
      { emoji: '❤️', count: 4, userReacted: true },
      { emoji: '👏', count: 4, userReacted: true },
      { emoji: '😍', count: 2, userReacted: false },
    ],
    isMe: false,
  },
  {
    id: 'msg-4',
    sender: 'Grandma Rose',
    senderId: 'mem-grandma',
    senderRole: 'Grandmother',
    avatar: 'R',
    avatarUrl: 'https://images.unsplash.com/photo-1581579438747-1dc8d17bbce4?auto=format&fit=crop&w=200&q=80',
    avatarBg: '#F3E8FF',
    avatarColor: '#6B21A8',
    time: '11:05 AM',
    text: "Oh my darling boy! What a champion! 🥳 Don't forget Sunday lunch is at my house at 11:30 AM.",
    reactions: [{ emoji: '❤️', count: 3, userReacted: true }],
    isMe: false,
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: '1',
    quote:
      'Finally, one place to organise family life, share memories and stay connected — rather than having everything scattered across different apps.',
    author: 'FAMIOO FAMILIES',
    familyType: 'The Smith Family · 4 members',
  },
  {
    id: '2',
    quote:
      'Famioo brought a sense of calm to our weekday chaos. My husband and teenagers actually check the calendar without me having to nag them.',
    author: 'CLAIRE & MARCUS',
    familyType: 'Parents of 3 · Surrey, UK',
  },
  {
    id: '3',
    quote:
      'Having a safe space to share photos of the grandkids where no social algorithms or ads can see them is priceless for our whole extended family.',
    author: 'THE DAVIES CLAN',
    familyType: '3 Generations Connected',
  },
];

export const APP_SCREENS_METADATA = [
  {
    id: 'welcome',
    title: 'Welcome',
    subtitle: 'Your private digital sanctuary.',
    description: 'A serene onboarding experience that introduces your household to a calm, algorithm-free digital home.',
  },
  {
    id: 'home',
    title: 'Home Feed',
    subtitle: "A soft view of today's moments and tasks.",
    description: 'A morning digest combining daily memories, monthly recaps, household tasks, and family consensus.',
  },
  {
    id: 'calendar',
    title: 'Calendar',
    subtitle: "Know what's coming next, together.",
    description: 'Synchronized household schedules, color-coded by person with clear responsibility for school, lessons, and dinners.',
  },
  {
    id: 'chat',
    title: 'Family Chat',
    subtitle: 'Keep everyone in the loop peacefully.',
    description: 'Pinned essential reminders, photo moments, reaction cheers, and gentle conversations without notification fatigue.',
  },
  {
    id: 'profile',
    title: 'Sanctuary & Profile',
    subtitle: 'Household rhythms and private settings.',
    description: 'Manage family members, memory vault statistics, household subscriptions, and gentle notification preferences.',
  },
];
