import React from 'react';
import { ArrowLeft, ArrowRight, BookOpen, Calendar, Clock } from 'lucide-react';
import { BLOG_POSTS } from '../data/blogData';
import type { AppPageRoute } from './PricingPage';

interface BlogIndexPageProps {
  onNavigate: (route: AppPageRoute) => void;
}

export const BlogIndexPage: React.FC<BlogIndexPageProps> = ({ onNavigate }) => {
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

  return (
    <main className="flex-1 bg-[#EFECE6] text-[#1A1A2E] pt-28 pb-20">
      <div className="max-w-[820px] mx-auto px-6">
        {/* Top Navigation Bar */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-8 mb-8 border-b border-[#D8E2D8]">
          <a
            href="/"
            onClick={(e) => handleLinkClick(e, 'home')}
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#2D4734] hover:text-[#5A7A61] transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Famioo</span>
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

        {/* Page Header (Single H1) */}
        <header className="mb-10">
          <p className="font-extrabold text-[#2D4734] mb-2 flex items-center gap-2 text-sm">
            <BookOpen className="w-4 h-4" />
            <span>Famioo Journal</span>
          </p>
          <h1 className="font-serif-editorial text-4xl sm:text-[44px] leading-[1.1] font-normal text-[#1A1A2E] mb-4">
            Famioo Blog
          </h1>
          <p className="text-[#5C574F] text-base leading-relaxed">
            Practical notes on calming household chaos, sharing the mental load, keeping a shared family calendar, and preserving private family memories.
          </p>
        </header>

        {/* Blog Articles List */}
        <section aria-labelledby="blog-posts-heading" className="space-y-6">
          <h2 id="blog-posts-heading" className="sr-only">
            Latest articles
          </h2>

          {BLOG_POSTS.map((post) => (
            <article
              key={post.slug}
              className="bg-[#FCFAF7] border border-[#D8E2D8] rounded-3xl p-7 sm:p-9 shadow-soft transition-shadow hover:shadow-soft-lg"
            >
              <div className="flex flex-wrap items-center gap-4 text-xs text-[#5C574F] font-medium mb-3">
                <span className="inline-flex items-center gap-1.5">
                  <Calendar className="w-3.5 h-3.5 text-[#2D4734]" />
                  <time dateTime={post.publishedDate}>{post.publishedLabel}</time>
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5 text-[#2D4734]" />
                  <span>{post.readingTime}</span>
                </span>
              </div>

              <h2 className="font-serif-editorial text-2xl sm:text-3xl font-bold text-[#1A1A2E] leading-snug mb-3">
                <a
                  href={post.slug}
                  onClick={(e) => handleLinkClick(e, post.route)}
                  className="hover:text-[#2D4734] transition-colors"
                >
                  {post.title}
                </a>
              </h2>

              <p className="text-[#5C574F] text-sm sm:text-base leading-relaxed mb-5">
                {post.excerpt}
              </p>

              <a
                href={post.slug}
                onClick={(e) => handleLinkClick(e, post.route)}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#2D4734] hover:text-[#5A7A61] underline underline-offset-4 transition-colors"
                id="blog-read-article-link"
              >
                <span>Read article</span>
                <ArrowRight className="w-4 h-4" />
              </a>
            </article>
          ))}
        </section>
      </div>
    </main>
  );
};
