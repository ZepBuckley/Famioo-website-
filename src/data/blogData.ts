import type { AppPageRoute } from '../components/PricingPage';

export interface BlogFaqItem {
  question: string;
  answer: string;
}

export type BlogPostRoute =
  | 'blog-organise-family-life'
  | 'blog-vs-whatsapp'
  | 'blog-chores-by-age';

export interface BlogPostMeta {
  route: BlogPostRoute;
  slug: string;
  title: string;
  metaTitle: string;
  metaDescription: string;
  publishedDate: string;
  publishedLabel: string;
  readingTime: string;
  excerpt: string;
}

export const ORGANISE_FAMILY_LIFE_POST: BlogPostMeta = {
  route: 'blog-organise-family-life',
  slug: '/blog/how-to-organise-family-life-mental-load-shared-calendar-private-photos',
  title: 'How to Organise Family Life Without Holding It All in Your Head',
  metaTitle:
    'How to Organise Family Life | Shared Calendar, Tasks & Private Photos | Famioo',
  metaDescription:
    'Reduce the mental load of family life with a shared family calendar, tasks with names on them, family polls and private photos — without plans getting buried in the group chat.',
  publishedDate: '2026-12-19',
  publishedLabel: '19 December 2026',
  readingTime: '5 min read',
  excerpt:
    'If you are carrying the mental load of school dates, PE kits, permission slips, and pickups, the answer is rarely "try harder" — it is moving family life into one shared system everyone can see.',
};

export const VS_WHATSAPP_POST: BlogPostMeta = {
  route: 'blog-vs-whatsapp',
  slug: '/blog/famioo-vs-whatsapp-family-group-chat',
  title:
    'Famioo vs WhatsApp Group Chat: Why Family Plans Get Buried, and What to Use Instead',
  metaTitle:
    'Famioo vs WhatsApp for Families | Private Family App vs Group Chat',
  metaDescription:
    'Family plans, photos and decisions get buried in WhatsApp group chats. Compare WhatsApp with Famioo, a private family app with calendar, tasks, polls, chat and memories.',
  publishedDate: '2026-12-19',
  publishedLabel: '19 December 2026',
  readingTime: '4 min read',
  excerpt:
    'WhatsApp is where most families already talk. Compare a family WhatsApp group side by side with Famioo so pickup swaps, school dates, tasks, polls, and memories stop getting buried.',
};

export const CHORES_BY_AGE_POST: BlogPostMeta = {
  route: 'blog-chores-by-age',
  slug: '/blog/chores-by-age-kids-teens-without-nagging',
  title:
    'Chores by Age: How to Give Kids and Teens Responsibility at Home Without Nagging',
  metaTitle:
    'Chores by Age for Kids & Teens | Family Tasks Without Nagging | Famioo',
  metaDescription:
    'Age-by-age chore ideas for children and teenagers, how to split tasks fairly between siblings, and how shared family tasks and reminders reduce nagging at home.',
  publishedDate: '2026-12-19',
  publishedLabel: '19 December 2026',
  readingTime: '5 min read',
  excerpt:
    'Age-appropriate chore lists from ages 4 to 18, how to split jobs fairly between siblings, and how shared task reminders let parents stop acting as the household reminder system.',
};

export const ORGANISE_FAMILY_LIFE_FAQS: BlogFaqItem[] = [
  {
    question: 'How much does Famioo cost per household?',
    answer:
      'Family Plan is £5/month for up to 5 people and Family Plan Plus is £7/month for up to 8. One organiser pays for the whole household.',
  },
  {
    question:
      "Is Famioo really private? Who can see our family's photos and plans?",
    answer:
      'Only people you personally invite can see your family space. There are no public profiles, no public feed and no ads.',
  },
  {
    question: 'What happens during the 7-day free trial?',
    answer:
      'You get full access in the iPhone app for 7 days. The trial does not automatically charge you when it ends; you choose whether to subscribe.',
  },
  {
    question: 'Can grandparents join Famioo?',
    answer:
      'Yes, if they use an iPhone: invite them to your family space to see shared photos, plans and chat privately, without public social media.',
  },
  {
    question: 'Is Famioo available on Android?',
    answer: 'Not yet. Famioo is launching first on iPhone/iOS.',
  },
  {
    question: 'How is Famioo different from a family WhatsApp group?',
    answer:
      'WhatsApp buries plans and photos in chat noise. Famioo separates your calendar, tasks, polls and memories from chat, so important details stay visible in one calm place.',
  },
];

export const VS_WHATSAPP_FAQS: BlogFaqItem[] = [
  {
    question: 'What is the best alternative to a family WhatsApp group?',
    answer:
      'If you need more than chat, look for a private family app with a shared calendar, tasks, polls and photo memories. Famioo is built for exactly that, invite-only and without a public feed.',
  },
  {
    question:
      'How do we decide a date everyone can make without a long chat thread?',
    answer:
      'Use a family poll with the date options, let everyone vote, and keep the result with the plan instead of buried in messages.',
  },
  {
    question: 'Can grandparents use Famioo instead of WhatsApp?',
    answer:
      'Yes, if they use an iPhone. Invite them to see private photos, plans and chat without joining public social media.',
  },
  {
    question: 'Does Famioo replace WhatsApp completely?',
    answer:
      'Not necessarily. Many families keep WhatsApp for everyday messaging and use Famioo for plans, tasks, decisions and memories that must not get buried.',
  },
];

export const CHORES_BY_AGE_FAQS: BlogFaqItem[] = [
  {
    question: 'What chores should a 10-year-old do?',
    answer:
      'Most 10-year-olds can make their bed, tidy their room, pack their school bag, sort laundry, empty small bins and help prepare simple food.',
  },
  {
    question: 'How do I get teenagers to help around the house?',
    answer:
      'Give real responsibility, agree jobs together, put tasks and reminders in a shared system, and review weekly instead of nagging daily.',
  },
  {
    question: 'How do we split chores fairly between siblings of different ages?',
    answer:
      'Match jobs to age and ability, rotate unpopular jobs, put a name on every task, and review the split together once a week.',
  },
  {
    question: 'What is the best app for family chores and tasks?',
    answer:
      'Look for shared tasks with names and reminders, a shared calendar, and privacy for children. Famioo combines family tasks, calendar, polls, chat and private photos in one invite-only iPhone app.',
  },
];

export const BLOG_POSTS: BlogPostMeta[] = [
  ORGANISE_FAMILY_LIFE_POST,
  VS_WHATSAPP_POST,
  CHORES_BY_AGE_POST,
];

export type { AppPageRoute };
