import fs from 'fs';
import path from 'path';
import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import { defineConfig, type Plugin } from 'vite';

interface StaticRouteMeta {
  filename: string;
  title: string;
  description: string;
  canonical: string;
  extraJsonLd?: string;
}

const STATIC_ROUTES: StaticRouteMeta[] = [
  {
    filename: 'pricing.html',
    title: 'Famioo Pricing — Family Plan & Family Plan Plus',
    description:
      'Famioo pricing for iPhone: Family Plan £5/month for up to 5 people and Family Plan Plus £7/month for up to 8 people. Start a 7-day free trial in the app.',
    canonical: 'https://famioo.app/pricing',
  },
  {
    filename: 'faq.html',
    title: 'Famioo FAQ — Private Family Social & Organiser App',
    description:
      'Answers about Famioo, the private family social and organiser app for iPhone: pricing, free trial, family members, privacy and Android availability.',
    canonical: 'https://famioo.app/faq',
    extraJsonLd: `<script type="application/ld+json" data-famioo-faq="true">
      ${JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: [
          {
            '@type': 'Question',
            name: 'What is Famioo?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: "Famioo is your family's private social home — a private social and organiser app for iPhone where families share photos, plans, tasks, polls, chat and memories in one place.",
            },
          },
          {
            '@type': 'Question',
            name: 'How much does Famioo cost per household?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Family Plan is £5/month for up to 5 people and Family Plan Plus is £7/month for up to 8 people. One organiser pays for the whole household; invited members do not each subscribe.',
            },
          },
          {
            '@type': 'Question',
            name: "Is Famioo really private? Who can see our family's photos and plans?",
            acceptedAnswer: {
              '@type': 'Answer',
              text: "Only people you personally invite with your family's invite code can see your space. There are no public profiles, no searchable accounts, no public feed and no strangers who can stumble across your family's photos or plans.",
            },
          },
          {
            '@type': 'Question',
            name: 'What happens during the 7-day free trial?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'You get full access in the iPhone app to your private family feed, shared calendar, tasks, reminders, polls, chat and monthly recaps for 7 days. The trial is in-app only and does not automatically charge you when it ends — you choose whether to subscribe.',
            },
          },
          {
            '@type': 'Question',
            name: 'How is Famioo different from our family or school WhatsApp group?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: "WhatsApp is built for fast back-and-forth messaging, so PE kit reminders, pick-up swaps and milestone photos quickly get buried under dozens of chats. Famioo keeps your household's plans, tasks, polls and chronological memories separate from chat noise, so important details stay visible in one calm place.",
            },
          },
          {
            '@type': 'Question',
            name: 'Is Famioo available on Android?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Not yet. Famioo is launching first on iPhone/iOS, and Android is not currently available.',
            },
          },
          {
            '@type': 'Question',
            name: 'Who pays for Famioo?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'One organiser pays for the whole family. Invited family members do not each need to subscribe.',
            },
          },
          {
            '@type': 'Question',
            name: 'Is Famioo end-to-end encrypted?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Famioo uses secure sign-in, access controls and encrypted connections and storage. Famioo does not claim end-to-end encryption.',
            },
          },
          {
            '@type': 'Question',
            name: 'What can families do in Famioo?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Share photo and video moments, chat privately, organise plans and tasks, run family polls and replay monthly memories.',
            },
          },
          {
            '@type': 'Question',
            name: 'Is Famioo a social media app?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Famioo is a private social app made only for your family, combined with organiser tools for plans, tasks, polls, chat and memories. There is no public feed, no followers and no ads.',
            },
          },
          {
            '@type': 'Question',
            name: 'How do I cancel Famioo?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Cancel in your Apple App Store subscription settings. Access continues until the end of the paid period, and cancelling does not delete your family memories.',
            },
          },
          {
            '@type': 'Question',
            name: 'What is the best family calendar app for keeping everyone organised in one place?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'A great family calendar app gives everyone in the household one shared view of daily life without clutter or ads. Famioo brings your shared family calendar, household tasks, gentle reminders and quick family polls together in one calm place — so school runs, clubs and appointments stay visible to both parents and older kids without juggling multiple apps.',
            },
          },
          {
            '@type': 'Question',
            name: 'How can parents reduce the mental load of managing a household?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: "Reducing the mental load of parenting starts with moving invisible details — appointments, permission slips, school dinner top-ups and grocery lists — out of one parent's head and into a shared system. In Famioo, shared tasks and gentle reminders let partners and older children see what needs doing and pick up tasks without constant verbal reminders.",
            },
          },
          {
            '@type': 'Question',
            name: 'What is a calm way to give older kids and teens responsibility at home?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Famioo gives tweens and teens a safe, ad-free place to check the family calendar, see their own tasks and vote in family polls. Because it is completely private and non-algorithmic, they gain real independence inside the household without being pushed onto public social media feeds.',
            },
          },
        ],
      })}
    </script>`,
  },
  {
    filename: 'privacy.html',
    title: 'Privacy Policy | Famioo',
    description:
      'Read how Famioo protects your family’s private photos, plans, tasks and messages.',
    canonical: 'https://famioo.app/privacy',
  },
  {
    filename: 'terms.html',
    title: 'Terms of Use | Famioo',
    description:
      'Famioo terms for the private family calendar and organiser app for iPhone, including Family Plan and Family Plan Plus subscriptions.',
    canonical: 'https://famioo.app/terms',
  },
  {
    filename: 'support.html',
    title: 'Support | Famioo',
    description:
      'Get help with Famioo, the private family calendar and organiser app for iPhone.',
    canonical: 'https://famioo.app/support',
    extraJsonLd: `<script type="application/ld+json" data-famioo-faq="true">
      ${JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: [
          {
            '@type': 'Question',
            name: 'How do I invite my family?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Create your family space in the iPhone app and share your invite code with the people who belong in your family.',
            },
          },
          {
            '@type': 'Question',
            name: 'How do subscriptions work?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Family Plan is £5/month for up to 5 people (including the organiser). Family Plan Plus is £7/month for up to 8 people (including the organiser). Prices may vary by App Store territory. The 7-day free trial starts in-app, one organiser pays for the family (invited members do not need to subscribe), and subscriptions auto-renew unless cancelled in Apple App Store settings. Famioo is launching first on iPhone/iOS; Android is not yet available.',
            },
          },
          {
            '@type': 'Question',
            name: 'How do I delete my account?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Open Famioo, go to Profile → Manage my account, then choose Close your account. Deleting your account does not cancel your Apple App Store subscription, so cancel that separately in App Store settings if needed.',
            },
          },
          {
            '@type': 'Question',
            name: 'Is Famioo private?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Yes. Famioo is invite-only, with no public feed. Only members of your family space can see your family moments, plans and chat.',
            },
          },
        ],
      })}
    </script>`,
  },
];

function escapeHtmlAttr(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function famiooSeoHtmlPlugin(): Plugin {
  return {
    name: 'famioo-seo-html-routes',
    closeBundle() {
      const distDir = path.resolve(__dirname, 'dist');
      const indexPath = path.join(distDir, 'index.html');
      if (!fs.existsSync(indexPath)) return;

      const baseHtml = fs.readFileSync(indexPath, 'utf8');
      const homeTitle =
        'Famioo — Private Family Social &amp; Organiser App for iPhone';
      const homeDesc =
        'Famioo is your family’s private social home — a private social and organiser app for iPhone where families share photos, plans, tasks, polls, chat and memories in one place.';

      for (const route of STATIC_ROUTES) {
        const escapedTitle = escapeHtmlAttr(route.title);
        const escapedDesc = escapeHtmlAttr(route.description);

        let html = baseHtml
          .replace(`<title>${homeTitle}</title>`, `<title>${escapedTitle}</title>`)
          .replaceAll(homeTitle, escapedTitle)
          .replace(
            /<meta\s+name="description"\s+content="[^"]*"\s*\/>/,
            `<meta name="description" content="${escapedDesc}" />`
          )
          .replace(
            /<meta\s+property="og:description"\s+content="[^"]*"\s*\/>/,
            `<meta property="og:description" content="${escapedDesc}" />`
          )
          .replace(
            /<meta\s+name="twitter:description"\s+content="[^"]*"\s*\/>/,
            `<meta name="twitter:description" content="${escapedDesc}" />`
          )
          .replaceAll('https://famioo.app/"', `${route.canonical}"`);

        // Ensure JSON-LD SoftwareApplication still keeps the core descriptor untouched
        if (!html.includes(homeDesc)) {
          html = html.replace(
            '"description": "' + escapedDesc + '"',
            '"description": "' + homeDesc + '"'
          );
        }

        if (route.extraJsonLd) {
          html = html.replace('</head>', `  ${route.extraJsonLd}\n  </head>`);
        }

        fs.writeFileSync(path.join(distDir, route.filename), html, 'utf8');
      }
    },
  };
}

export default defineConfig(() => {
  return {
    plugins: [react(), tailwindcss(), famiooSeoHtmlPlugin()],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modify—file watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
