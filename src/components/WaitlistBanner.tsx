import React, { useState } from 'react';
import { ArrowRight, Check, Shield } from 'lucide-react';
import confetti from 'canvas-confetti';

export const WaitlistBanner: React.FC = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;

    setIsSubmitting(true);
    setErrorMessage(null);

    try {
      const formData = new FormData();
      if (name.trim()) {
        formData.append('name', name.trim());
      }
      formData.append('email', email.trim());

      const response = await fetch('https://formbold.com/s/oaYn4', {
        method: 'POST',
        headers: {
          Accept: 'application/json',
        },
        body: formData,
      });

      if (response.ok) {
        setIsSubmitted(true);
        try {
          confetti({
            particleCount: 80,
            spread: 70,
            origin: { y: 0.6 },
            colors: ['#6B8F71', '#5A7A61', '#FAFAF8', '#E5E7EB'],
          });
        } catch {
          // Safe fallback
        }
      } else {
        const data = await response.json().catch(() => null);
        setErrorMessage(
          data?.message || 'Something went wrong while submitting. Please try again.'
        );
      }
    } catch {
      setErrorMessage(
        'Unable to connect right now. Please check your internet connection and try again.'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="waitlist" className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <div className="relative rounded-3xl bg-[#6B8F71] border border-solid border-[#5A7A61] p-8 sm:p-14 md:p-16 text-white overflow-hidden shadow-soft-lg">
        {/* Subtle decorative background circles */}
        <div className="absolute top-0 right-0 -mr-20 -mt-20 w-80 h-80 rounded-full bg-white/10 blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-80 h-80 rounded-full bg-[#5A7A61]/40 blur-3xl pointer-events-none" />

        <div className="relative z-10 max-w-3xl mx-auto text-center">
          {!isSubmitted ? (
            <>
              {/* Heading */}
              <h2 className="font-serif-editorial text-3xl sm:text-5xl md:text-6xl font-normal tracking-tight mb-4 text-white">
                Join us <span className="italic text-white font-normal underline decoration-white/40 underline-offset-8">early</span>
              </h2>

              {/* Subtitle */}
              <p className="text-base sm:text-lg text-white/90 font-normal leading-relaxed max-w-2xl mx-auto mb-10 text-balance">
                We're building Famioo with families like yours. Join the waitlist
                and help shape the future of family life.
              </p>

              {/* Inline Form */}
              <form
                action="https://formbold.com/s/oaYn4"
                method="POST"
                onSubmit={handleSubmit}
                className="flex flex-col sm:flex-row items-stretch sm:items-end justify-center gap-3 sm:gap-4 max-w-2xl mx-auto"
              >
                {/* Person's Name */}
                <div className="flex-1 text-left">
                  <label
                    htmlFor="waitlist-name"
                    className="block text-xs font-semibold text-white mb-1.5 ml-1"
                  >
                    Your Name
                  </label>
                  <input
                    id="waitlist-name"
                    name="name"
                    type="text"
                    required
                    placeholder="Sarah Smith"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full bg-white text-[#1A1A2E] placeholder:text-stone-400 px-4 py-3.5 rounded-xl border border-[#5A7A61] focus:outline-none focus:ring-2 focus:ring-white shadow-xs text-sm"
                  />
                </div>

                {/* Email Address */}
                <div className="flex-1 text-left">
                  <label
                    htmlFor="waitlist-email"
                    className="block text-xs font-semibold text-white mb-1.5 ml-1"
                  >
                    Email Address
                  </label>
                  <input
                    id="waitlist-email"
                    name="email"
                    type="email"
                    required
                    placeholder="hello@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full bg-white text-[#1A1A2E] placeholder:text-stone-400 px-4 py-3.5 rounded-xl border border-[#5A7A61] focus:outline-none focus:ring-2 focus:ring-white shadow-xs text-sm"
                  />
                </div>

                {/* Submit Button */}
                <div className="pt-2 sm:pt-0">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full sm:w-auto px-7 py-3.5 rounded-xl bg-[#1A1A2E] hover:bg-[#2A2A3E] active:scale-[0.98] text-white text-sm font-semibold flex items-center justify-center gap-2 transition-all shadow-md cursor-pointer whitespace-nowrap h-[48px] disabled:opacity-75"
                    id="waitlist-submit-btn"
                  >
                    <span>{isSubmitting ? 'Joining...' : 'Join the Waitlist'}</span>
                    {!isSubmitting && <ArrowRight className="w-4 h-4" />}
                  </button>
                </div>
              </form>

              {errorMessage && (
                <div className="mt-4 p-3 rounded-xl bg-[#1A1A2E]/80 border border-white/20 text-white text-xs max-w-lg mx-auto">
                  {errorMessage}
                </div>
              )}

              {/* Privacy text below form */}
              <p className="text-xs text-white/80 mt-6 flex items-center justify-center gap-1.5">
                <Shield className="w-3.5 h-3.5 text-white" />
                <span>We respect your privacy. No spam, ever.</span>
              </p>
            </>
          ) : (
            /* Success confirmation card */
            <div className="bg-[#5A7A61]/90 backdrop-blur-md rounded-2xl p-8 sm:p-10 border border-white/20 text-white max-w-lg mx-auto animate-in fade-in zoom-in-95 duration-300 text-center">
              <div className="w-12 h-12 rounded-full bg-white text-[#5A7A61] flex items-center justify-center mx-auto mb-4 shadow-xs">
                <Check className="w-6 h-6 stroke-[3]" />
              </div>
              <h3 className="font-serif-editorial text-2xl sm:text-3xl font-bold mb-2">
                🎉 You're on the list!
              </h3>
              <p className="text-white/90 text-sm sm:text-base font-normal leading-relaxed">
                {name ? `Thank you, ${name}! ` : ''}We'll let you know when we launch.
              </p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
