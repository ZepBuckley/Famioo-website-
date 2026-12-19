/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useCallback } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { ValueProposition } from './components/ValueProposition';
import { ScreensShowcase } from './components/ScreensShowcase';
import { TestimonialQuote } from './components/TestimonialQuote';
import { HowItWorks } from './components/HowItWorks';
import { Pricing } from './components/Pricing';
import { HomeFaq } from './components/HomeFaq';
import { DownloadBanner } from './components/DownloadBanner';
import { Footer } from './components/Footer';
import { InteractiveAppModal } from './components/InteractiveAppModal';
import { LegalModal } from './components/LegalModal';
import { LegalSupportPage } from './components/LegalSupportPage';
import { PricingPage, type AppPageRoute } from './components/PricingPage';
import { FaqPage, FAMIOO_FAQS } from './components/FaqPage';
import { BlogIndexPage } from './components/BlogIndexPage';
import { BlogPostPage } from './components/BlogPostPage';
import { NotFoundPage } from './components/NotFoundPage';
import { FAMIOO_CORE_DESCRIPTION } from './config/appStore';
import {
  CHORES_BY_AGE_FAQS,
  CHORES_BY_AGE_POST,
  ORGANISE_FAMILY_LIFE_FAQS,
  ORGANISE_FAMILY_LIFE_POST,
  VS_WHATSAPP_FAQS,
  VS_WHATSAPP_POST,
  type BlogFaqItem,
  type BlogPostMeta,
  type BlogPostRoute,
} from './data/blogData';

type AppRoute = AppPageRoute | 'not-found';

function getRouteFromPath(pathname: string): AppRoute {
  const clean = pathname.toLowerCase().replace(/\/+$/, '').replace(/\.html$/, '');
  if (clean === '' || clean === '/') return 'home';
  if (clean === '/pricing') return 'pricing';
  if (clean === '/faq') return 'faq';
  if (clean === '/blog') return 'blog';
  if (clean === ORGANISE_FAMILY_LIFE_POST.slug) {
    return 'blog-organise-family-life';
  }
  if (clean === VS_WHATSAPP_POST.slug) {
    return 'blog-vs-whatsapp';
  }
  if (clean === CHORES_BY_AGE_POST.slug) {
    return 'blog-chores-by-age';
  }
  if (clean === '/privacy') return 'privacy';
  if (clean === '/terms') return 'terms';
  if (clean === '/support') return 'support';
  return 'not-found';
}

interface RouteSeoMeta {
  title: string;
  description: string;
  canonical: string;
  robots: string;
  ogType?: 'website' | 'article';
}

const ROUTE_META: Record<AppRoute, RouteSeoMeta> = {
  home: {
    title: 'Famioo — Private Family Social & Organiser App for iPhone',
    description: FAMIOO_CORE_DESCRIPTION,
    canonical: 'https://famioo.app/',
    robots: 'index, follow',
  },
  pricing: {
    title: 'Famioo Pricing — Family Plan & Family Plan Plus',
    description:
      'Famioo pricing for iPhone: Family Plan £5/month for up to 5 people and Family Plan Plus £7/month for up to 8 people. Start a 7-day free trial in the app.',
    canonical: 'https://famioo.app/pricing',
    robots: 'index, follow',
  },
  faq: {
    title: 'Famioo FAQ — Private Family Social & Organiser App',
    description:
      'Answers about Famioo, the private family social and organiser app for iPhone: pricing, free trial, family members, privacy and Android availability.',
    canonical: 'https://famioo.app/faq',
    robots: 'index, follow',
  },
  blog: {
    title: 'Famioo Blog — Family Organisation, Shared Calendars & Private Photos',
    description:
      'Guides for parents on reducing the mental load of family life, keeping a shared family calendar, and sharing family photos privately.',
    canonical: 'https://famioo.app/blog',
    robots: 'index, follow',
  },
  'blog-organise-family-life': {
    title: ORGANISE_FAMILY_LIFE_POST.metaTitle,
    description: ORGANISE_FAMILY_LIFE_POST.metaDescription,
    canonical: `https://famioo.app${ORGANISE_FAMILY_LIFE_POST.slug}`,
    robots: 'index, follow',
    ogType: 'article',
  },
  'blog-vs-whatsapp': {
    title: VS_WHATSAPP_POST.metaTitle,
    description: VS_WHATSAPP_POST.metaDescription,
    canonical: `https://famioo.app${VS_WHATSAPP_POST.slug}`,
    robots: 'index, follow',
    ogType: 'article',
  },
  'blog-chores-by-age': {
    title: CHORES_BY_AGE_POST.metaTitle,
    description: CHORES_BY_AGE_POST.metaDescription,
    canonical: `https://famioo.app${CHORES_BY_AGE_POST.slug}`,
    robots: 'index, follow',
    ogType: 'article',
  },
  privacy: {
    title: 'Privacy Policy | Famioo',
    description:
      'Read how Famioo protects your family’s private photos, plans, tasks and messages.',
    canonical: 'https://famioo.app/privacy',
    robots: 'index, follow',
  },
  terms: {
    title: 'Terms of Use | Famioo',
    description:
      'Famioo terms for the private family calendar and organiser app for iPhone, including Family Plan and Family Plan Plus subscriptions.',
    canonical: 'https://famioo.app/terms',
    robots: 'index, follow',
  },
  support: {
    title: 'Support | Famioo',
    description:
      'Get help with Famioo, the private family calendar and organiser app for iPhone.',
    canonical: 'https://famioo.app/support',
    robots: 'index, follow',
  },
  'not-found': {
    title: 'Page Not Found | Famioo',
    description:
      'The page you are looking for could not be found on Famioo.',
    canonical: 'https://famioo.app/',
    robots: 'noindex',
  },
};

const FAQ_PAGE_JSON_LD = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: FAMIOO_FAQS.map((item) => ({
    '@type': 'Question',
    name: item.question,
    acceptedAnswer: {
      '@type': 'Answer',
      text: item.answer,
    },
  })),
};

function buildArticleJsonLd(post: BlogPostMeta) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: post.title,
    description: post.metaDescription,
    datePublished: post.publishedDate,
    dateModified: post.publishedDate,
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': `https://famioo.app${post.slug}`,
    },
    image: 'https://famioo.app/og-image.jpg',
    author: {
      '@type': 'Organization',
      name: 'Famioo',
      url: 'https://famioo.app',
    },
    publisher: {
      '@type': 'Organization',
      name: 'Famioo',
      url: 'https://famioo.app',
      logo: {
        '@type': 'ImageObject',
        url: 'https://famioo.app/og-image.jpg',
      },
    },
  };
}

function buildFaqJsonLd(items: BlogFaqItem[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer,
      },
    })),
  };
}

const BLOG_POST_ARTICLE_JSON_LD_MAP: Record<BlogPostRoute, object> = {
  'blog-organise-family-life': buildArticleJsonLd(ORGANISE_FAMILY_LIFE_POST),
  'blog-vs-whatsapp': buildArticleJsonLd(VS_WHATSAPP_POST),
  'blog-chores-by-age': buildArticleJsonLd(CHORES_BY_AGE_POST),
};

const BLOG_POST_FAQ_JSON_LD_MAP: Record<BlogPostRoute, object> = {
  'blog-organise-family-life': buildFaqJsonLd(ORGANISE_FAMILY_LIFE_FAQS),
  'blog-vs-whatsapp': buildFaqJsonLd(VS_WHATSAPP_FAQS),
  'blog-chores-by-age': buildFaqJsonLd(CHORES_BY_AGE_FAQS),
};

function isBlogPostRoute(route: AppRoute): route is BlogPostRoute {
  return (
    route === 'blog-organise-family-life' ||
    route === 'blog-vs-whatsapp' ||
    route === 'blog-chores-by-age'
  );
}

const SUPPORT_FAQ_JSON_LD = {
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
};

function setMetaContent(selector: string, content: string) {
  const el = document.querySelector(selector);
  if (el) {
    el.setAttribute('content', content);
  }
}

export default function App() {
  const [activeRoute, setActiveRoute] = useState<AppRoute>(() =>
    getRouteFromPath(window.location.pathname)
  );

  // Modal states
  const [interactiveModalOpen, setInteractiveModalOpen] = useState(false);
  const [selectedScreenTab, setSelectedScreenTab] = useState<string>('home');
  const [legalModalType, setLegalModalType] = useState<'privacy' | 'terms' | 'contact' | null>(null);

  // Normalize trailing slashes on known routes in browser history
  useEffect(() => {
    const pathname = window.location.pathname;
    if (pathname.length > 1 && pathname.endsWith('/')) {
      const normalized = pathname.replace(/\/+$/, '');
      const route = getRouteFromPath(normalized);
      if (route !== 'not-found') {
        window.history.replaceState({}, '', normalized + window.location.search + window.location.hash);
      }
    }
  }, []);

  useEffect(() => {
    const handlePopState = () => {
      setActiveRoute(getRouteFromPath(window.location.pathname));
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  // Sync per-page SEO metadata, canonical URL, Open Graph, Twitter cards, and FAQPage JSON-LD
  useEffect(() => {
    const meta = ROUTE_META[activeRoute];
    document.title = meta.title;

    setMetaContent('meta[name="description"]', meta.description);
    setMetaContent('meta[name="robots"]', meta.robots);
    setMetaContent('meta[property="og:type"]', meta.ogType ?? 'website');
    setMetaContent('meta[property="og:title"]', meta.title);
    setMetaContent('meta[property="og:description"]', meta.description);
    setMetaContent('meta[property="og:url"]', meta.canonical);
    setMetaContent('meta[name="twitter:title"]', meta.title);
    setMetaContent('meta[name="twitter:description"]', meta.description);

    const canonicalEl = document.querySelector('link[rel="canonical"]');
    if (canonicalEl) {
      canonicalEl.setAttribute('href', meta.canonical);
    }

    const existingFaqScript = document.querySelector('script[data-famioo-faq="true"]');
    const faqSchemaForRoute =
      activeRoute === 'faq'
        ? FAQ_PAGE_JSON_LD
        : activeRoute === 'support'
        ? SUPPORT_FAQ_JSON_LD
        : isBlogPostRoute(activeRoute)
        ? BLOG_POST_FAQ_JSON_LD_MAP[activeRoute]
        : null;

    if (faqSchemaForRoute) {
      const script = existingFaqScript ?? document.createElement('script');
      script.setAttribute('type', 'application/ld+json');
      script.setAttribute('data-famioo-faq', 'true');
      script.textContent = JSON.stringify(faqSchemaForRoute);
      if (!existingFaqScript) {
        document.head.appendChild(script);
      }
    } else if (existingFaqScript) {
      existingFaqScript.remove();
    }

    const existingArticleScript = document.querySelector('script[data-famioo-article="true"]');
    if (isBlogPostRoute(activeRoute)) {
      const script = existingArticleScript ?? document.createElement('script');
      script.setAttribute('type', 'application/ld+json');
      script.setAttribute('data-famioo-article', 'true');
      script.textContent = JSON.stringify(BLOG_POST_ARTICLE_JSON_LD_MAP[activeRoute]);
      if (!existingArticleScript) {
        document.head.appendChild(script);
      }
    } else if (existingArticleScript) {
      existingArticleScript.remove();
    }
  }, [activeRoute]);

  const navigateToRoute = useCallback((route: AppPageRoute, sectionId?: string) => {
    const targetPath =
      route === 'home'
        ? sectionId
          ? `/#${sectionId}`
          : '/'
        : route === 'blog-organise-family-life'
        ? ORGANISE_FAMILY_LIFE_POST.slug
        : route === 'blog-vs-whatsapp'
        ? VS_WHATSAPP_POST.slug
        : route === 'blog-chores-by-age'
        ? CHORES_BY_AGE_POST.slug
        : `/${route}`;
    if (window.location.pathname + window.location.hash !== targetPath) {
      window.history.pushState({}, '', targetPath);
    }
    setActiveRoute(route);

    if (route === 'home' && sectionId) {
      requestAnimationFrame(() => {
        setTimeout(() => {
          const el = document.getElementById(sectionId);
          if (el) {
            el.scrollIntoView({ behavior: 'smooth' });
          }
        }, 40);
      });
    } else {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  }, []);

  const scrollToSectionOrHome = useCallback(
    (sectionId: string) => {
      if (activeRoute !== 'home') {
        navigateToRoute('home', sectionId);
        return;
      }
      const el = document.getElementById(sectionId);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
      }
    },
    [activeRoute, navigateToRoute]
  );

  const handleOpenLiveSimulator = (screenId: string = 'home') => {
    setSelectedScreenTab(screenId);
    setInteractiveModalOpen(true);
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex flex-col font-sans-clean selection:bg-slate-900 selection:text-white">
      {/* Fixed Navigation Header */}
      <Navbar
        onOpenInteractiveDemo={() => handleOpenLiveSimulator('home')}
        isSubpage={activeRoute !== 'home'}
        activeRoute={activeRoute === 'not-found' ? 'home' : activeRoute}
        onNavigateHome={(sectionId) => navigateToRoute('home', sectionId)}
        onNavigatePage={(page) => navigateToRoute(page)}
      />

      {activeRoute === 'home' ? (
        /* Main Content Sections matching exact visual design */
        <main className="flex-1 bg-[#FAFAF8]">
          {/* Hero Section */}
          <Hero />

          {/* Section 1: Value Proposition (3 pillars) */}
          <ValueProposition />

          {/* Section 2: Flagship Interactive Phone Showcase Carousel */}
          <ScreensShowcase
            onOpenLiveSimulator={handleOpenLiveSimulator}
          />

          {/* Section 3: Editorial Testimonial Quote */}
          <TestimonialQuote />

          {/* Section 4: How it Works (3 simple steps) */}
          <HowItWorks />

          {/* Section 5: Transparent Family Pricing */}
          <Pricing onNavigatePage={(page) => navigateToRoute(page)} />

          {/* Section 6: Frequently Asked Questions */}
          <HomeFaq onNavigatePage={(page) => navigateToRoute(page)} />

          {/* Section 7: App Store Launch & Free Trial Banner */}
          <DownloadBanner />
        </main>
      ) : activeRoute === 'not-found' ? (
        <NotFoundPage
          onNavigateHome={() => navigateToRoute('home')}
          onNavigatePage={(page) => navigateToRoute(page)}
        />
      ) : activeRoute === 'pricing' ? (
        <PricingPage onNavigate={(route) => navigateToRoute(route)} />
      ) : activeRoute === 'faq' ? (
        <FaqPage onNavigate={(route) => navigateToRoute(route)} />
      ) : activeRoute === 'blog' ? (
        <BlogIndexPage onNavigate={(route) => navigateToRoute(route)} />
      ) : isBlogPostRoute(activeRoute) ? (
        <BlogPostPage
          route={activeRoute}
          onNavigate={(route) => navigateToRoute(route)}
        />
      ) : (
        <LegalSupportPage
          page={activeRoute}
          onNavigate={(route) => navigateToRoute(route)}
        />
      )}

      {/* Global Footer */}
      <Footer
        onNavigatePage={(page) => navigateToRoute(page)}
        onNavigateHomeSection={scrollToSectionOrHome}
      />

      {/* Full Live Interactive App Simulator Modal */}
      <InteractiveAppModal
        isOpen={interactiveModalOpen}
        initialTab={selectedScreenTab}
        onClose={() => setInteractiveModalOpen(false)}
      />

      {/* Legal & Contact Modals */}
      <LegalModal
        type={legalModalType}
        onClose={() => setLegalModalType(null)}
        onOpenFullPage={(page) => navigateToRoute(page)}
      />
    </div>
  );
}
