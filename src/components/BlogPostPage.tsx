import React from 'react';
import { ArrowLeft, ArrowRight, Calendar, Clock } from 'lucide-react';
import { APP_STORE_URL } from '../config/appStore';
import {
  BLOG_POSTS,
  CHORES_BY_AGE_FAQS,
  CHORES_BY_AGE_POST,
  ORGANISE_FAMILY_LIFE_FAQS,
  ORGANISE_FAMILY_LIFE_POST,
  VS_WHATSAPP_FAQS,
  VS_WHATSAPP_POST,
  type BlogFaqItem,
  type BlogPostMeta,
  type BlogPostRoute,
} from '../data/blogData';
import type { AppPageRoute } from './PricingPage';

interface BlogPostPageProps {
  route: BlogPostRoute;
  onNavigate: (route: AppPageRoute) => void;
}

const POST_MAP: Record<
  BlogPostRoute,
  { meta: BlogPostMeta; faqs: BlogFaqItem[] }
> = {
  'blog-organise-family-life': {
    meta: ORGANISE_FAMILY_LIFE_POST,
    faqs: ORGANISE_FAMILY_LIFE_FAQS,
  },
  'blog-vs-whatsapp': {
    meta: VS_WHATSAPP_POST,
    faqs: VS_WHATSAPP_FAQS,
  },
  'blog-chores-by-age': {
    meta: CHORES_BY_AGE_POST,
    faqs: CHORES_BY_AGE_FAQS,
  },
};

export const BlogPostPage: React.FC<BlogPostPageProps> = ({
  route,
  onNavigate,
}) => {
  const handleLinkClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    target: AppPageRoute
  ) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) {
      return;
    }
    e.preventDefault();
    onNavigate(target);
  };

  const { meta, faqs } = POST_MAP[route];
  const otherPosts = BLOG_POSTS.filter((p) => p.route !== route);

  const linkClass =
    'text-[#2D4734] underline underline-offset-2 hover:text-[#5A7A61] font-medium';

  return (
    <main className="flex-1 bg-[#EFECE6] text-[#1A1A2E] pt-28 pb-20">
      <div className="max-w-[820px] mx-auto px-6">
        {/* Top Navigation Bar */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-8 mb-8 border-b border-[#D8E2D8]">
          <a
            href="/blog"
            onClick={(e) => handleLinkClick(e, 'blog')}
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#2D4734] hover:text-[#5A7A61] transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>All blog articles</span>
          </a>

          <nav aria-label="Related Famioo pages" className="flex items-center gap-2 flex-wrap">
            <a
              href="/pricing"
              onClick={(e) => handleLinkClick(e, 'pricing')}
              className="px-3.5 py-1.5 rounded-full text-xs font-semibold bg-[#FCFAF7] text-[#2D4734] border border-[#D8E2D8] hover:bg-white transition-colors"
            >
              Pricing
            </a>
            <a
              href="/faq"
              onClick={(e) => handleLinkClick(e, 'faq')}
              className="px-3.5 py-1.5 rounded-full text-xs font-semibold bg-[#FCFAF7] text-[#2D4734] border border-[#D8E2D8] hover:bg-white transition-colors"
            >
              FAQ
            </a>
            <a
              href="/support"
              onClick={(e) => handleLinkClick(e, 'support')}
              className="px-3.5 py-1.5 rounded-full text-xs font-semibold bg-[#FCFAF7] text-[#2D4734] border border-[#D8E2D8] hover:bg-white transition-colors"
            >
              Support
            </a>
          </nav>
        </div>

        <article className="leading-[1.7] text-base text-[#1A1A2E]">
          <header className="mb-8">
            <div className="flex flex-wrap items-center gap-4 text-xs text-[#5C574F] font-medium mb-3">
              <span className="font-extrabold text-[#2D4734] uppercase tracking-wider">
                Famioo Blog
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Calendar className="w-3.5 h-3.5 text-[#2D4734]" />
                <time dateTime={meta.publishedDate}>{meta.publishedLabel}</time>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5 text-[#2D4734]" />
                <span>{meta.readingTime}</span>
              </span>
            </div>

            <h1 className="font-serif-editorial text-3xl sm:text-[44px] leading-[1.12] font-normal text-[#1A1A2E] mb-5">
              {meta.title}
            </h1>
          </header>

          {route === 'blog-organise-family-life' && (
            <>
              <p className="mb-5 text-[#2D2A26]">
                If you are the person who remembers the PE kit, the permission slip, the birthday card, the dentist appointment and whose turn it is to collect from clubs, you are not disorganised. You are carrying the mental load of family life: the invisible life admin of noticing, remembering, planning and reminding, on top of doing.
              </p>

              <p className="mb-8 text-[#2D2A26]">
                Parents ask the same questions again and again: How do other parents manage the daily juggle without feeling completely drained? How can I reduce the mental load and get it out of my head? How do we split life admin fairly? The answer is rarely "try harder". It is moving family life out of one person's head — and out of the group chat scroll — into one shared system everyone can see.
              </p>

              <h2 className="font-serif-editorial text-2xl sm:text-[28px] font-bold text-[#1A1A2E] mt-10 mb-3">
                Why family life ends up in one person's head
              </h2>
              <p className="mb-4 text-[#2D2A26]">
                School dates live in one inbox. Pickups are agreed in a chat. A grandparent asks for photos. A form needs signing by Friday. None of it is huge, but together it makes one parent the family secretary, and everyone else asks that person instead of checking a shared place.
              </p>
              <p className="mb-6 text-[#2D2A26]">
                A{' '}
                <a
                  href="/pricing"
                  onClick={(e) => handleLinkClick(e, 'pricing')}
                  className={linkClass}
                >
                  shared family calendar
                </a>{' '}
                only helps if plans, tasks, decisions and photos live together. Otherwise you still juggle WhatsApp, Apple or Google Calendar, notes apps and a camera roll — and still hold the joins between them in your head.
              </p>

              <h2 className="font-serif-editorial text-2xl sm:text-[28px] font-bold text-[#1A1A2E] mt-10 mb-3">
                Why the family group chat is a bad calendar
              </h2>
              <p className="mb-4 text-[#2D2A26]">
                WhatsApp is brilliant for fast messages and terrible as a filing system. A pickup swap, a school date and a milestone photo get buried under dozens of chats, forwards and "ok"s. Muting a noisy group feels rude, but leaving it unmuted means the important plan is still impossible to find later. (See our side-by-side comparison:{' '}
                <a
                  href={VS_WHATSAPP_POST.slug}
                  onClick={(e) => handleLinkClick(e, 'blog-vs-whatsapp')}
                  className={linkClass}
                >
                  Famioo vs WhatsApp Group Chat
                </a>
                .)
              </p>
              <p className="mb-6 text-[#2D2A26]">
                The fix is not leaving the chat. It is giving each kind of family information a home: plans on a calendar, jobs as tasks, decisions as polls, photos as memories, and chat for chat.
              </p>

              <h2 className="font-serif-editorial text-2xl sm:text-[28px] font-bold text-[#1A1A2E] mt-10 mb-3">
                A shared family calendar everyone can actually see
              </h2>
              <p className="mb-6 text-[#2D2A26]">
                A great family calendar app gives the household one shared view of who is doing what: school runs, clubs, appointments, birthdays and INSET days, with reminders before things happen. When both parents and older kids can see the same week, "I didn't know" and "you never told me" happen less, and school admin stops depending on one parent forwarding every email.
              </p>

              <h2 className="font-serif-editorial text-2xl sm:text-[28px] font-bold text-[#1A1A2E] mt-10 mb-3">
                Tasks with a name on them
              </h2>
              <p className="mb-6 text-[#2D2A26]">
                Reducing mental load means sharing the noticing, not just the doing.{' '}
                <a
                  href={CHORES_BY_AGE_POST.slug}
                  onClick={(e) => handleLinkClick(e, 'blog-chores-by-age')}
                  className={linkClass}
                >
                  Shared tasks and gentle reminders
                </a>{' '}
                let a partner or older child see what needs doing and pick it up without constant verbal reminders. For tweens and teens, checking the family calendar, seeing their own tasks and voting in family polls is a calm way to build responsibility at home — real independence inside the household, without a public social feed.
              </p>

              <h2 className="font-serif-editorial text-2xl sm:text-[28px] font-bold text-[#1A1A2E] mt-10 mb-3">
                Polls for decisions chat cannot settle
              </h2>
              <p className="mb-6 text-[#2D2A26]">
                Choosing a date for a family get-together in a group chat can take 60 messages and still end unclear. A quick family poll makes options visible, lets everyone vote, and keeps the decision somewhere findable.
              </p>

              <h2 className="font-serif-editorial text-2xl sm:text-[28px] font-bold text-[#1A1A2E] mt-10 mb-3">
                Private photos and memories, without public social media
              </h2>
              <p className="mb-6 text-[#2D2A26]">
                Many parents want grandparents to see everyday photos without posting children publicly or joining another social network. An invite-only private family app lets only people you invite see photos and plans: no public profiles, no searchable accounts, no followers, no ads. Past weeks can sit in Memories, and a Monthly Recap can replay the month's moments, so thousands of camera-roll photos become family memories you can actually find.
              </p>

              <h2 className="font-serif-editorial text-2xl sm:text-[28px] font-bold text-[#1A1A2E] mt-10 mb-3">
                A 20-minute weekly reset
              </h2>
              <p className="mb-6 text-[#2D2A26]">
                Once a week, together: check the shared calendar for school dates and pickups, add tasks with names on them, settle one decision with a poll, and share the week's best photos. Twenty minutes of weekly planning beats a week of reminders from one person's head.
              </p>

              <h2 className="font-serif-editorial text-2xl sm:text-[28px] font-bold text-[#1A1A2E] mt-10 mb-3">
                Do you need another app if you have WhatsApp and a calendar?
              </h2>
              <p className="mb-6 text-[#2D2A26]">
                If WhatsApp plus Apple or Google Calendar already works for your household, keep it. A family organiser app helps when plans get buried in chat, one parent holds everything, photos are scattered, and grandparents or older kids are out of the loop. That is the gap Famioo is built for.
              </p>

              <h2 className="font-serif-editorial text-2xl sm:text-[28px] font-bold text-[#1A1A2E] mt-10 mb-3">
                How Famioo fits
              </h2>
              <p className="mb-8 text-[#2D2A26]">
                Famioo is your family's private social home: a private social and organiser app for iPhone where families share photos, plans, tasks, polls, chat and memories in one place. One organiser pays:{' '}
                <a
                  href="/pricing"
                  onClick={(e) => handleLinkClick(e, 'pricing')}
                  className={linkClass}
                >
                  Family Plan is £5/month for up to 5 people, Family Plan Plus is £7/month for up to 8
                </a>
                , and invited members do not each subscribe.
              </p>
            </>
          )}

          {route === 'blog-vs-whatsapp' && (
            <>
              <p className="mb-5 text-[#2D2A26]">
                WhatsApp is where most families already talk. So why do pickup swaps, school dates and milestone photos still get lost?
              </p>
              <p className="mb-8 text-[#2D2A26]">
                Because a group chat is built for fast back-and-forth messaging, not for{' '}
                <a
                  href={ORGANISE_FAMILY_LIFE_POST.slug}
                  onClick={(e) => handleLinkClick(e, 'blog-organise-family-life')}
                  className={linkClass}
                >
                  organising family life
                </a>
                . This guide compares a family WhatsApp group with Famioo, a private family social and organiser app, so you can decide what your household actually needs.
              </p>

              <h2 className="font-serif-editorial text-2xl sm:text-[28px] font-bold text-[#1A1A2E] mt-10 mb-4">
                Why family plans get buried in WhatsApp
              </h2>
              <ul className="list-disc pl-6 space-y-2.5 mb-5 text-[#2D2A26]">
                <li>A plan agreed on Monday sits under 200 messages by Friday.</li>
                <li>Photos mix with forwards, jokes and school-group noise.</li>
                <li>Decisions end with "ok" from some people and silence from others.</li>
                <li>Muting a noisy group feels rude, but not muting means constant interruptions.</li>
                <li>Grandparents and older kids miss context, and one parent becomes the person everyone asks.</li>
              </ul>
              <p className="mb-8 text-[#2D2A26]">
                WhatsApp is not the problem. Using chat as a calendar, task list, photo album and decision tool is.
              </p>

              <h2 className="font-serif-editorial text-2xl sm:text-[28px] font-bold text-[#1A1A2E] mt-10 mb-4">
                Famioo vs WhatsApp: side by side
              </h2>
              <div className="overflow-x-auto mb-8 rounded-2xl border border-[#D8E2D8] bg-[#FCFAF7]">
                <table className="w-full text-left border-collapse text-sm">
                  <thead>
                    <tr className="bg-[#EBF2EC] border-b border-[#D8E2D8]">
                      <th className="py-3.5 px-4 font-bold text-[#1A1A2E]">Need</th>
                      <th className="py-3.5 px-4 font-bold text-[#1A1A2E]">
                        WhatsApp group chat
                      </th>
                      <th className="py-3.5 px-4 font-bold text-[#2D4734]">
                        Famioo
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#E5E1D8] text-[#2D2A26]">
                    <tr>
                      <td className="py-3 px-4 font-semibold">Family chat</td>
                      <td className="py-3 px-4">Yes, fast messaging</td>
                      <td className="py-3 px-4">Yes, private family chat</td>
                    </tr>
                    <tr>
                      <td className="py-3 px-4 font-semibold">
                        Shared calendar and plans
                      </td>
                      <td className="py-3 px-4">No, plans are messages</td>
                      <td className="py-3 px-4">Yes, shared family calendar</td>
                    </tr>
                    <tr>
                      <td className="py-3 px-4 font-semibold">
                        Tasks and reminders
                      </td>
                      <td className="py-3 px-4">No, reminders are people nagging</td>
                      <td className="py-3 px-4">
                        <a
                          href={CHORES_BY_AGE_POST.slug}
                          onClick={(e) => handleLinkClick(e, 'blog-chores-by-age')}
                          className={linkClass}
                        >
                          Yes, shared tasks with gentle reminders
                        </a>
                      </td>
                    </tr>
                    <tr>
                      <td className="py-3 px-4 font-semibold">
                        Decisions and dates
                      </td>
                      <td className="py-3 px-4">Long message threads</td>
                      <td className="py-3 px-4">
                        Family polls everyone can vote in
                      </td>
                    </tr>
                    <tr>
                      <td className="py-3 px-4 font-semibold">
                        Photos and memories
                      </td>
                      <td className="py-3 px-4">Buried in chat media</td>
                      <td className="py-3 px-4">
                        Private moments, Memories and Monthly Recap
                      </td>
                    </tr>
                    <tr>
                      <td className="py-3 px-4 font-semibold">Who can see</td>
                      <td className="py-3 px-4">Group members, plus forwards</td>
                      <td className="py-3 px-4">
                        Invite-only family, no public feed
                      </td>
                    </tr>
                    <tr>
                      <td className="py-3 px-4 font-semibold">Ads and followers</td>
                      <td className="py-3 px-4">No ads in chat</td>
                      <td className="py-3 px-4">
                        No ads, no followers, no public profiles
                      </td>
                    </tr>
                    <tr>
                      <td className="py-3 px-4 font-semibold">Cost</td>
                      <td className="py-3 px-4">Free</td>
                      <td className="py-3 px-4">
                        <a
                          href="/pricing"
                          onClick={(e) => handleLinkClick(e, 'pricing')}
                          className={linkClass}
                        >
                          £5/month up to 5 people, £7/month up to 8; prices vary by App Store country
                        </a>
                      </td>
                    </tr>
                    <tr>
                      <td className="py-3 px-4 font-semibold">Platforms</td>
                      <td className="py-3 px-4">iPhone, Android, web</td>
                      <td className="py-3 px-4">
                        iPhone first; Android not yet available
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <h2 className="font-serif-editorial text-2xl sm:text-[28px] font-bold text-[#1A1A2E] mt-10 mb-3">
                When WhatsApp is enough
              </h2>
              <p className="mb-6 text-[#2D2A26]">
                Keep WhatsApp if your family mainly chats, plans are simple, and nobody is carrying all the remembering. It is free, everyone has it, and it works across iPhone and Android.
              </p>

              <h2 className="font-serif-editorial text-2xl sm:text-[28px] font-bold text-[#1A1A2E] mt-10 mb-3">
                When a private family app helps
              </h2>
              <p className="mb-6 text-[#2D2A26]">
                Famioo helps when plans get buried, one parent holds the{' '}
                <a
                  href={ORGANISE_FAMILY_LIFE_POST.slug}
                  onClick={(e) => handleLinkClick(e, 'blog-organise-family-life')}
                  className={linkClass}
                >
                  mental load
                </a>
                , photos are scattered across camera rolls, grandparents want private updates without public social media, or choosing a date takes a 60-message thread. Calendar, tasks, polls, chat and memories each have a home, so important details stay visible.
              </p>

              <h2 className="font-serif-editorial text-2xl sm:text-[28px] font-bold text-[#1A1A2E] mt-10 mb-3">
                Is Famioo private?
              </h2>
              <p className="mb-6 text-[#2D2A26]">
                Only people you personally invite can see your family space. There are no public profiles, no searchable accounts, no public feed and no ads. Famioo does not claim end-to-end encryption; it uses secure sign-in, access controls and encrypted connections and storage.
              </p>

              <h2 className="font-serif-editorial text-2xl sm:text-[28px] font-bold text-[#1A1A2E] mt-10 mb-3">
                How much does Famioo cost?
              </h2>
              <p className="mb-8 text-[#2D2A26]">
                One organiser pays for the whole household.{' '}
                <a
                  href="/pricing"
                  onClick={(e) => handleLinkClick(e, 'pricing')}
                  className={linkClass}
                >
                  Family Plan is £5/month for up to 5 people and Family Plan Plus is £7/month for up to 8
                </a>
                , and prices vary by App Store country. The 7-day free trial starts in the iPhone app and does not automatically charge you when it ends.
              </p>
            </>
          )}

          {route === 'blog-chores-by-age' && (
            <>
              <p className="mb-5 text-[#2D2A26]">
                "How do I get my kids to do chores without nagging?" is one of the most common parenting questions in the world. The problem is usually not laziness. It is that jobs live in a parent's head, get announced at the worst moment, and feel unfair between siblings.
              </p>
              <p className="mb-8 text-[#2D2A26]">
                A calmer system has three parts: age-appropriate chores, a fair split everyone can see, and reminders that do not come from you — part of{' '}
                <a
                  href={ORGANISE_FAMILY_LIFE_POST.slug}
                  onClick={(e) => handleLinkClick(e, 'blog-organise-family-life')}
                  className={linkClass}
                >
                  organising family life without holding it all in your head
                </a>
                .
              </p>

              <h2 className="font-serif-editorial text-2xl sm:text-[28px] font-bold text-[#1A1A2E] mt-10 mb-4">
                Chores by age: what children can realistically do
              </h2>

              <h3 className="font-serif-editorial text-xl font-bold text-[#1A1A2E] mt-6 mb-2">
                Ages 4-6
              </h3>
              <p className="mb-5 text-[#2D2A26]">
                Put toys and books away, put dirty clothes in the laundry basket, water a plant, help set the table, feed a pet with supervision. Keep jobs short, visible and finished in minutes.
              </p>

              <h3 className="font-serif-editorial text-xl font-bold text-[#1A1A2E] mt-6 mb-2">
                Ages 7-10
              </h3>
              <p className="mb-5 text-[#2D2A26]">
                Make their bed, tidy their room, pack their school bag, empty small bins, help prepare simple snacks, sort laundry, wipe the bathroom sink. Children this age can follow a short checklist in order.
              </p>

              <h3 className="font-serif-editorial text-xl font-bold text-[#1A1A2E] mt-6 mb-2">
                Ages 11-13
              </h3>
              <p className="mb-5 text-[#2D2A26]">
                Load and unload the dishwasher, vacuum shared rooms, clean their bathroom, prepare a simple meal, take out recycling, walk a dog, manage their own homework and sports kit. Tweens can check a family calendar and plan around clubs and school.
              </p>

              <h3 className="font-serif-editorial text-xl font-bold text-[#1A1A2E] mt-6 mb-2">
                Ages 14-18
              </h3>
              <p className="mb-5 text-[#2D2A26]">
                Cook a family meal, do their own laundry, clean shared spaces, help younger siblings get ready, run small errands, manage their own appointments and deadlines. Teenagers respond better to real responsibility than to being treated like small children.
              </p>

              <p className="mb-6 text-[#2D2A26]">
                Every child is different. Start below what you think they can do, let them succeed, then add one job at a time.
              </p>

              <h2 className="font-serif-editorial text-2xl sm:text-[28px] font-bold text-[#1A1A2E] mt-10 mb-4">
                How to split chores fairly between siblings
              </h2>
              <p className="mb-4 text-[#2D2A26]">
                Fair does not mean identical. A 7-year-old and a 15-year-old should not carry the same load, and siblings notice instantly when one child always gets the easy jobs.
              </p>
              <ul className="list-disc pl-6 space-y-2.5 mb-5 text-[#2D2A26]">
                <li>List every household job in one shared place, so the invisible work is visible.</li>
                <li>Put a name on each task, and rotate the unpopular jobs weekly.</li>
                <li>Match jobs to age and ability, not to who complains least.</li>
                <li>Let children choose between two jobs where you can. Choice reduces resistance.</li>
                <li>Review the split together once a week, instead of renegotiating daily.</li>
              </ul>
              <p className="mb-6 text-[#2D2A26]">
                When tasks are written down with names on them, arguments move from "you always ask me" to checking the list.
              </p>

              <h2 className="font-serif-editorial text-2xl sm:text-[28px] font-bold text-[#1A1A2E] mt-10 mb-4">
                How to stop nagging about chores
              </h2>
              <p className="mb-4 text-[#2D2A26]">
                Nagging happens when you are the reminder system. Replace verbal reminders with a shared system (rather than letting reminders get lost in a{' '}
                <a
                  href={VS_WHATSAPP_POST.slug}
                  onClick={(e) => handleLinkClick(e, 'blog-vs-whatsapp')}
                  className={linkClass}
                >
                  WhatsApp group chat
                </a>
                ):
              </p>
              <ul className="list-disc pl-6 space-y-2.5 mb-6 text-[#2D2A26]">
                <li>Agree the job and when it happens, together, not in the moment.</li>
                <li>Put it on a shared family task list with a gentle reminder.</li>
                <li>Let the reminder do the asking. You only follow up once.</li>
                <li>Notice completion out loud. Recognition works better than criticism.</li>
                <li>If a job keeps failing, shrink it or move it to a better time before blaming the child.</li>
              </ul>

              <h2 className="font-serif-editorial text-2xl sm:text-[28px] font-bold text-[#1A1A2E] mt-10 mb-3">
                Giving tweens and teens responsibility without public social media
              </h2>
              <p className="mb-6 text-[#2D2A26]">
                Older kids need independence, but many parents do not want that to mean public social feeds, followers and algorithms. A private, invite-only family app gives tweens and teens a safe place to check the family calendar, see their own tasks, vote in family polls and share photos with family only.
              </p>

              <h2 className="font-serif-editorial text-2xl sm:text-[28px] font-bold text-[#1A1A2E] mt-10 mb-3">
                How Famioo helps with family tasks
              </h2>
              <p className="mb-8 text-[#2D2A26]">
                Famioo is a private family social and organiser app, used by families internationally. Shared tasks with gentle reminders, a shared calendar, family polls, private chat and photo memories live in one invite-only place, with no public feed and no ads. One organiser pays:{' '}
                <a
                  href="/pricing"
                  onClick={(e) => handleLinkClick(e, 'pricing')}
                  className={linkClass}
                >
                  Family Plan is £5/month for up to 5 people and Family Plan Plus is £7/month for up to 8
                </a>
                , and prices vary by App Store country. The 7-day free trial starts in the app and does not automatically charge you when it ends. Android is not yet available.
              </p>
            </>
          )}

          {/* Visible FAQ Section inside the Article */}
          <section aria-labelledby="post-faq-heading" className="mt-10 pt-8 border-t border-[#D8E2D8]">
            <h2
              id="post-faq-heading"
              className="font-serif-editorial text-2xl sm:text-[28px] font-bold text-[#1A1A2E] mb-6"
            >
              Frequently asked questions
            </h2>

            <div className="space-y-4">
              {faqs.map((item) => (
                <div
                  key={item.question}
                  className="bg-[#FCFAF7] border border-[#D8E2D8] rounded-2xl p-5 sm:p-6"
                >
                  <h3 className="font-serif-editorial text-lg sm:text-xl font-bold text-[#1A1A2E] mb-2">
                    {item.question}
                  </h3>
                  <p className="text-[#5C574F] text-sm sm:text-base leading-relaxed">
                    {item.answer}
                  </p>
                </div>
              ))}
            </div>

            <p className="mt-6 text-sm font-semibold text-[#2D4734]">
              Have more questions?{' '}
              <a
                href="/faq"
                onClick={(e) => handleLinkClick(e, 'faq')}
                className="underline underline-offset-2 hover:text-[#5A7A61]"
              >
                See all Famioo FAQs
              </a>{' '}
              or compare plans on{' '}
              <a
                href="/pricing"
                onClick={(e) => handleLinkClick(e, 'pricing')}
                className="underline underline-offset-2 hover:text-[#5A7A61]"
              >
                Famioo Pricing
              </a>
              .
            </p>
          </section>

          {/* Related Blog Guides */}
          <section aria-labelledby="related-guides-heading" className="mt-10 pt-8 border-t border-[#D8E2D8]">
            <h2
              id="related-guides-heading"
              className="font-serif-editorial text-2xl font-bold text-[#1A1A2E] mb-4"
            >
              More from the Famioo Blog
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {otherPosts.map((other) => (
                <a
                  key={other.route}
                  href={other.slug}
                  onClick={(e) => handleLinkClick(e, other.route)}
                  className="block bg-[#FCFAF7] border border-[#D8E2D8] hover:border-[#6B8F71] rounded-2xl p-5 transition-colors"
                >
                  <h3 className="font-serif-editorial text-base sm:text-lg font-bold text-[#1A1A2E] mb-1.5 leading-snug">
                    {other.title}
                  </h3>
                  <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#2D4734]">
                    Read guide <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </a>
              ))}
            </div>
          </section>

          {/* Bottom Trial CTA */}
          <section className="mt-10 bg-[#FCFAF7] border border-[#D8E2D8] rounded-2xl p-6 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div>
              <h2 className="font-serif-editorial text-xl font-bold text-[#1A1A2E] mb-1">
                Try Famioo with your family
              </h2>
              <p className="text-sm text-[#5C574F]">
                Start your 7-day free trial in the iPhone app. No automatic charge when the trial ends.
              </p>
            </div>

            <a
              href={APP_STORE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2 rounded-full bg-[#6B8F71] hover:bg-[#5A7A61] text-white text-xs font-semibold inline-flex items-center gap-1.5 whitespace-nowrap transition-colors"
            >
              <span>Start 7-day free trial</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </a>
          </section>
        </article>
      </div>
    </main>
  );
};
