import React, { useState, useEffect, useRef } from 'react';
import { Menu, X, Shield, Sparkles, ChevronRight, ChevronDown, BookOpen } from 'lucide-react';
import type { AppPageRoute } from './PricingPage';
import { APP_STORE_URL } from '../config/appStore';
import { BLOG_POSTS } from '../data/blogData';

interface NavbarProps {
  onOpenInteractiveDemo: (screenId?: string) => void;
  isSubpage?: boolean;
  activeRoute?: AppPageRoute;
  onNavigateHome?: (sectionId?: string) => void;
  onNavigatePage?: (page: AppPageRoute) => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  onOpenInteractiveDemo,
  isSubpage = false,
  activeRoute = 'home',
  onNavigateHome,
  onNavigatePage,
}) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [desktopBlogOpen, setDesktopBlogOpen] = useState(false);
  const [mobileBlogOpen, setMobileBlogOpen] = useState(false);
  const blogMenuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (
        blogMenuRef.current &&
        !blogMenuRef.current.contains(e.target as Node)
      ) {
        setDesktopBlogOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const showSolidBar = isScrolled || isSubpage;
  const isBlogRoute =
    activeRoute === 'blog' ||
    activeRoute === 'blog-organise-family-life' ||
    activeRoute === 'blog-vs-whatsapp' ||
    activeRoute === 'blog-chores-by-age';

  const handleSectionLink = (
    e: React.MouseEvent<HTMLAnchorElement>,
    sectionId?: string
  ) => {
    if (isSubpage && onNavigateHome) {
      e.preventDefault();
      onNavigateHome(sectionId);
    }
  };

  const handlePageLink = (
    e: React.MouseEvent<HTMLAnchorElement>,
    target: AppPageRoute
  ) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) {
      return;
    }
    if (onNavigatePage) {
      e.preventDefault();
      onNavigatePage(target);
    }
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          showSolidBar
            ? 'bg-white/95 backdrop-blur-md shadow-xs py-3.5 border-b border-slate-200'
            : 'bg-transparent py-5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <a
              href={isSubpage ? '/' : '#'}
              onClick={(e) => handleSectionLink(e)}
              className="flex items-center gap-2 group cursor-pointer"
              id="navbar-logo"
            >
              <span
                className={`font-serif-editorial text-2xl sm:text-3xl font-bold tracking-tight transition-colors ${
                  showSolidBar
                    ? 'text-[#6B8F71] group-hover:text-[#5A7A61]'
                    : 'text-white group-hover:text-white/90 drop-shadow-sm'
                }`}
              >
                Famioo
              </span>
              <span className="w-1.5 h-1.5 rounded-full bg-[#6B8F71] inline-block mb-1"></span>
            </a>

            {/* Desktop Navigation Links */}
            <nav className="hidden md:flex items-center gap-4 lg:gap-6">
              <a
                href="/#about"
                onClick={(e) => handleSectionLink(e, 'about')}
                className={`text-sm font-medium whitespace-nowrap transition-colors ${
                  showSolidBar
                    ? 'text-[#6B7280] hover:text-[#1A1A2E]'
                    : 'text-white/85 hover:text-white drop-shadow-xs'
                }`}
                id="nav-link-about"
              >
                About
              </a>
              <a
                href="/#features"
                onClick={(e) => handleSectionLink(e, 'features')}
                className={`text-sm font-medium whitespace-nowrap transition-colors ${
                  showSolidBar
                    ? 'text-[#6B7280] hover:text-[#1A1A2E]'
                    : 'text-white/85 hover:text-white drop-shadow-xs'
                }`}
                id="nav-link-features"
              >
                Features
              </a>
              <a
                href="/#screens"
                onClick={(e) => handleSectionLink(e, 'screens')}
                className={`text-sm font-medium whitespace-nowrap transition-colors flex items-center gap-1.5 ${
                  showSolidBar
                    ? 'text-[#6B7280] hover:text-[#1A1A2E]'
                    : 'text-white/85 hover:text-white drop-shadow-xs'
                }`}
                id="nav-link-screens"
              >
                App Preview
                <span
                  className={`text-[10px] uppercase font-semibold px-2 py-0.5 rounded-full border ${
                    showSolidBar
                      ? 'bg-[#EBF2EC] text-[#5A7A61] border-[#6B8F71]/30'
                      : 'bg-[#6B8F71]/30 text-white border-white/20'
                  }`}
                >
                  Demo
                </span>
              </a>
              <a
                href="/#how-it-works"
                onClick={(e) => handleSectionLink(e, 'how-it-works')}
                className={`hidden xl:inline-block text-sm font-medium whitespace-nowrap transition-colors ${
                  showSolidBar
                    ? 'text-[#6B7280] hover:text-[#1A1A2E]'
                    : 'text-white/85 hover:text-white drop-shadow-xs'
                }`}
                id="nav-link-how-it-works"
              >
                How It Works
              </a>
              <a
                href="/pricing"
                onClick={(e) => handlePageLink(e, 'pricing')}
                className={`text-sm font-medium whitespace-nowrap transition-colors ${
                  activeRoute === 'pricing'
                    ? 'text-[#2D4734] font-semibold'
                    : showSolidBar
                    ? 'text-[#6B7280] hover:text-[#1A1A2E]'
                    : 'text-white/85 hover:text-white drop-shadow-xs'
                }`}
                id="nav-link-pricing"
              >
                Pricing
              </a>
              <a
                href="/faq"
                onClick={(e) => handlePageLink(e, 'faq')}
                className={`text-sm font-medium whitespace-nowrap transition-colors ${
                  activeRoute === 'faq'
                    ? 'text-[#2D4734] font-semibold'
                    : showSolidBar
                    ? 'text-[#6B7280] hover:text-[#1A1A2E]'
                    : 'text-white/85 hover:text-white drop-shadow-xs'
                }`}
                id="nav-link-faq"
              >
                FAQ
              </a>

              {/* Desktop Blog Dropdown */}
              <div className="relative" ref={blogMenuRef}>
                <button
                  type="button"
                  onClick={() => setDesktopBlogOpen((prev) => !prev)}
                  aria-expanded={desktopBlogOpen}
                  aria-haspopup="true"
                  className={`inline-flex items-center gap-1 text-sm font-medium whitespace-nowrap transition-colors cursor-pointer ${
                    isBlogRoute
                      ? showSolidBar
                        ? 'text-[#2D4734] font-semibold'
                        : 'text-white font-semibold'
                      : showSolidBar
                      ? 'text-[#6B7280] hover:text-[#1A1A2E]'
                      : 'text-white/85 hover:text-white drop-shadow-xs'
                  }`}
                  id="nav-link-blog"
                >
                  <span>Blog</span>
                  <ChevronDown
                    className={`w-3.5 h-3.5 transition-transform ${
                      desktopBlogOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>

                {desktopBlogOpen && (
                  <div className="absolute right-0 mt-3 w-80 bg-white rounded-2xl shadow-xl border border-slate-200 p-2 z-50 text-left">
                    <a
                      href="/blog"
                      onClick={(e) => {
                        setDesktopBlogOpen(false);
                        handlePageLink(e, 'blog');
                      }}
                      className="flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-sm font-semibold text-[#1A1A2E] hover:bg-[#EBF2EC] hover:text-[#2D4734] transition-colors"
                      id="nav-dropdown-blog-index"
                    >
                      <BookOpen className="w-4 h-4 text-[#6B8F71] shrink-0" />
                      <span>All Blog Posts</span>
                    </a>
                    <div className="my-1 border-t border-slate-100" />
                    <div className="space-y-1">
                      {BLOG_POSTS.map((post, idx) => (
                        <a
                          key={post.route}
                          href={post.slug}
                          onClick={(e) => {
                            setDesktopBlogOpen(false);
                            handlePageLink(e, post.route);
                          }}
                          className="block px-3 py-2 rounded-xl hover:bg-[#EBF2EC]/70 transition-colors"
                          id={`nav-dropdown-blog-post-${idx}`}
                        >
                          <span className="block text-xs font-medium text-[#1A1A2E] leading-snug">
                            {post.title}
                          </span>
                        </a>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              <a
                href="/support"
                onClick={(e) => handlePageLink(e, 'support')}
                className={`text-sm font-medium whitespace-nowrap transition-colors ${
                  activeRoute === 'support'
                    ? 'text-[#2D4734] font-semibold'
                    : showSolidBar
                    ? 'text-[#6B7280] hover:text-[#1A1A2E]'
                    : 'text-white/85 hover:text-white drop-shadow-xs'
                }`}
                id="nav-link-support"
              >
                Support
              </a>
            </nav>

            {/* Right Action CTAs */}
            <div className="flex items-center gap-3">
              <a
                href={APP_STORE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className={`hidden sm:inline-flex items-center justify-center px-3.5 py-1.5 rounded-full text-xs font-semibold active:scale-[0.98] transition-all shadow-xs cursor-pointer whitespace-nowrap ${
                  showSolidBar
                    ? 'text-white bg-[#6B8F71] hover:bg-[#5A7A61]'
                    : 'text-white bg-[#6B8F71] hover:bg-[#5A7A61] shadow-md'
                }`}
                id="nav-cta-trial"
              >
                Start 7-day free trial
              </a>

              {/* Mobile menu toggle button */}
              <button
                type="button"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className={`md:hidden p-2 rounded-lg transition-colors cursor-pointer ${
                  showSolidBar
                    ? 'text-[#1A1A2E] hover:bg-stone-100'
                    : 'text-white hover:bg-white/10'
                }`}
                aria-label="Toggle navigation menu"
                id="nav-mobile-toggle"
              >
                {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Drawer Navigation */}
      {mobileMenuOpen && (
        <div
          className="fixed inset-0 z-50 md:hidden bg-slate-950/40 backdrop-blur-xs flex flex-col justify-end"
          onClick={() => setMobileMenuOpen(false)}
        >
          <div
            className="bg-white rounded-t-3xl p-6 shadow-2xl border-t border-slate-200 space-y-6 max-h-[85vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between pb-4 border-b border-slate-100">
              <div className="flex items-center gap-2">
                <span className="font-serif-editorial text-2xl font-bold text-[#6B8F71]">
                  Famioo
                </span>
                <span className="w-1.5 h-1.5 rounded-full bg-[#6B8F71]"></span>
              </div>
              <button
                type="button"
                onClick={() => setMobileMenuOpen(false)}
                className="p-2 rounded-full hover:bg-stone-100 text-stone-500"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <nav className="flex flex-col space-y-4">
              <a
                href="/#about"
                onClick={(e) => {
                  setMobileMenuOpen(false);
                  handleSectionLink(e, 'about');
                }}
                className="text-lg font-medium text-[#1A1A2E] py-2 border-b border-stone-100 flex items-center justify-between"
              >
                About
                <ChevronRight className="w-4 h-4 text-stone-400" />
              </a>
              <a
                href="/#features"
                onClick={(e) => {
                  setMobileMenuOpen(false);
                  handleSectionLink(e, 'features');
                }}
                className="text-lg font-medium text-[#1A1A2E] py-2 border-b border-stone-100 flex items-center justify-between"
              >
                Features
                <ChevronRight className="w-4 h-4 text-stone-400" />
              </a>
              <a
                href="/#screens"
                onClick={(e) => {
                  setMobileMenuOpen(false);
                  handleSectionLink(e, 'screens');
                }}
                className="text-lg font-medium text-[#1A1A2E] py-2 border-b border-stone-100 flex items-center justify-between"
              >
                <span>
                  App Preview <span className="text-xs bg-[#EBF2EC] text-[#5A7A61] border border-[#6B8F71]/30 font-semibold px-2 py-0.5 rounded-full ml-2">Demo</span>
                </span>
                <ChevronRight className="w-4 h-4 text-stone-400" />
              </a>
              <a
                href="/#how-it-works"
                onClick={(e) => {
                  setMobileMenuOpen(false);
                  handleSectionLink(e, 'how-it-works');
                }}
                className="text-lg font-medium text-[#1A1A2E] py-2 border-b border-stone-100 flex items-center justify-between"
              >
                How It Works
                <ChevronRight className="w-4 h-4 text-stone-400" />
              </a>
              <a
                href="/pricing"
                onClick={(e) => {
                  setMobileMenuOpen(false);
                  handlePageLink(e, 'pricing');
                }}
                className="text-lg font-medium text-[#1A1A2E] py-2 border-b border-stone-100 flex items-center justify-between"
              >
                Pricing
                <ChevronRight className="w-4 h-4 text-stone-400" />
              </a>
              <a
                href="/faq"
                onClick={(e) => {
                  setMobileMenuOpen(false);
                  handlePageLink(e, 'faq');
                }}
                className="text-lg font-medium text-[#1A1A2E] py-2 border-b border-stone-100 flex items-center justify-between"
              >
                FAQ
                <ChevronRight className="w-4 h-4 text-stone-400" />
              </a>

              {/* Mobile Sidebar Blog Dropdown */}
              <div className="border-b border-stone-100 pb-2">
                <button
                  type="button"
                  onClick={() => setMobileBlogOpen((prev) => !prev)}
                  aria-expanded={mobileBlogOpen}
                  className="w-full text-lg font-medium text-[#1A1A2E] py-2 flex items-center justify-between cursor-pointer"
                  id="mobile-nav-blog-toggle"
                >
                  <span>Blog</span>
                  <ChevronDown
                    className={`w-4 h-4 text-stone-400 transition-transform ${
                      mobileBlogOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {mobileBlogOpen && (
                  <div className="pl-3 pt-1 pb-2 space-y-2">
                    <a
                      href="/blog"
                      onClick={(e) => {
                        setMobileMenuOpen(false);
                        setMobileBlogOpen(false);
                        handlePageLink(e, 'blog');
                      }}
                      className="block text-sm font-semibold text-[#2D4734] py-1.5"
                      id="mobile-nav-blog-index"
                    >
                      All Blog Posts
                    </a>
                    {BLOG_POSTS.map((post, idx) => (
                      <a
                        key={post.route}
                        href={post.slug}
                        onClick={(e) => {
                          setMobileMenuOpen(false);
                          setMobileBlogOpen(false);
                          handlePageLink(e, post.route);
                        }}
                        className="block text-sm text-[#5C574F] hover:text-[#1A1A2E] py-1 leading-snug"
                        id={`mobile-nav-blog-post-${idx}`}
                      >
                        {post.title}
                      </a>
                    ))}
                  </div>
                )}
              </div>

              <a
                href="/support"
                onClick={(e) => {
                  setMobileMenuOpen(false);
                  handlePageLink(e, 'support');
                }}
                className="text-lg font-medium text-[#1A1A2E] py-2 border-b border-stone-100 flex items-center justify-between"
              >
                Support
                <ChevronRight className="w-4 h-4 text-stone-400" />
              </a>
            </nav>

            <div className="pt-2 space-y-3">
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenInteractiveDemo();
                }}
                className="w-full py-3 rounded-full border border-stone-200 text-[#1A1A2E] font-semibold text-sm flex items-center justify-center gap-2 hover:bg-stone-50 transition-colors"
              >
                <Sparkles className="w-4 h-4 text-[#6B8F71]" />
                Test Drive Interactive Demo
              </button>

              <div className="flex justify-center">
                <a
                  href={APP_STORE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setMobileMenuOpen(false)}
                  className="px-5 py-2.5 rounded-full bg-[#6B8F71] text-white font-semibold text-sm shadow-sm hover:bg-[#5A7A61] transition-colors inline-flex items-center justify-center"
                >
                  Start 7-day free trial
                </a>
              </div>
            </div>

            <div className="pt-2 text-center text-xs text-[#6B7280] flex items-center justify-center gap-1.5">
              <Shield className="w-3.5 h-3.5 text-[#6B8F71]" />
              <span>Private by design. Just for your family.</span>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
