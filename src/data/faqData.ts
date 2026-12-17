import type { AppPageRoute } from '../components/PricingPage';

export interface FaqItem {
  question: string;
  answer: string;
  featuredOnHome?: boolean;
  link?: {
    label: string;
    route: AppPageRoute;
  };
}

export const FAMIOO_FAQS: FaqItem[] = [
  {
    question: 'What is Famioo?',
    answer:
      "Famioo is your family's private social home — a private social and organiser app for iPhone where families share photos, plans, tasks, polls, chat and memories in one place.",
    featuredOnHome: true,
  },
  {
    question: 'How much does Famioo cost per household?',
    answer:
      'Family Plan is £5/month for up to 5 people and Family Plan Plus is £7/month for up to 8 people. One organiser pays for the whole household; invited members do not each subscribe.',
    featuredOnHome: true,
    link: { label: 'View full pricing details', route: 'pricing' },
  },
  {
    question: "Is Famioo really private? Who can see our family's photos and plans?",
    answer:
      "Only people you personally invite with your family's invite code can see your space. There are no public profiles, no searchable accounts, no public feed and no strangers who can stumble across your family's photos or plans.",
    featuredOnHome: true,
    link: { label: 'Read our Privacy Policy', route: 'privacy' },
  },
  {
    question: 'What happens during the 7-day free trial?',
    answer:
      'You get full access in the iPhone app to your private family feed, shared calendar, tasks, reminders, polls, chat and monthly recaps for 7 days. The trial is in-app only and does not automatically charge you when it ends — you choose whether to subscribe.',
    featuredOnHome: true,
  },
  {
    question: 'How is Famioo different from our family or school WhatsApp group?',
    answer:
      "WhatsApp is built for fast back-and-forth messaging, so PE kit reminders, pick-up swaps and milestone photos quickly get buried under dozens of chats. Famioo keeps your household's plans, tasks, polls and chronological memories separate from chat noise, so important details stay visible in one calm place.",
    featuredOnHome: true,
  },
  {
    question: 'Is Famioo available on Android?',
    answer:
      'Not yet. Famioo is launching first on iPhone/iOS, and Android is not currently available.',
    featuredOnHome: true,
  },
  {
    question: 'Who pays for Famioo?',
    answer:
      'One organiser pays for the whole family. Invited family members do not each need to subscribe.',
    link: { label: 'See Family Plan & Plus', route: 'pricing' },
  },
  {
    question: 'Is Famioo end-to-end encrypted?',
    answer:
      'Famioo uses secure sign-in, access controls and encrypted connections and storage. Famioo does not claim end-to-end encryption.',
  },
  {
    question: 'What can families do in Famioo?',
    answer:
      'Share photo and video moments, chat privately, organise plans and tasks, run family polls and replay monthly memories.',
  },
  {
    question: 'Is Famioo a social media app?',
    answer:
      'Famioo is a private social app made only for your family, combined with organiser tools for plans, tasks, polls, chat and memories. There is no public feed, no followers and no ads.',
  },
  {
    question: 'How do I cancel Famioo?',
    answer:
      'Cancel in your Apple App Store subscription settings. Access continues until the end of the paid period, and cancelling does not delete your family memories.',
    link: { label: 'Read Terms of Use', route: 'terms' },
  },
  {
    question:
      'What is the best family calendar app for keeping everyone organised in one place?',
    answer:
      'A great family calendar app gives everyone in the household one shared view of daily life without clutter or ads. Famioo brings your shared family calendar, household tasks, gentle reminders and quick family polls together in one calm place — so school runs, clubs and appointments stay visible to both parents and older kids without juggling multiple apps.',
  },
  {
    question: 'How can parents reduce the mental load of managing a household?',
    answer:
      "Reducing the mental load of parenting starts with moving invisible details — appointments, permission slips, school dinner top-ups and grocery lists — out of one parent's head and into a shared system. In Famioo, shared tasks and gentle reminders let partners and older children see what needs doing and pick up tasks without constant verbal reminders.",
  },
  {
    question:
      'What is a calm way to give older kids and teens responsibility at home?',
    answer:
      'Famioo gives tweens and teens a safe, ad-free place to check the family calendar, see their own tasks and vote in family polls. Because it is completely private and non-algorithmic, they gain real independence inside the household without being pushed onto public social media feeds.',
  },
];

export const HOME_FAQS: FaqItem[] = FAMIOO_FAQS.filter(
  (item) => item.featuredOnHome
);
