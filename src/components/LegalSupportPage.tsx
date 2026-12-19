import React from 'react';
import { ArrowLeft, Mail, Shield, FileText, HelpCircle, CreditCard } from 'lucide-react';
import type { AppPageRoute } from './PricingPage';

export type LegalSupportRoute = 'privacy' | 'terms' | 'support';

interface LegalSupportPageProps {
  page: LegalSupportRoute;
  onNavigate: (route: AppPageRoute) => void;
}

const EmailLink: React.FC = () => (
  <a
    href="mailto:hello@famioo.app"
    className="text-[#2D4734] underline underline-offset-2 hover:text-[#5A7A61] font-medium"
  >
    hello@famioo.app
  </a>
);

export const LegalSupportPage: React.FC<LegalSupportPageProps> = ({
  page,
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

  return (
    <main className="flex-1 bg-[#EFECE6] text-[#1A1A2E] pt-28 pb-20">
      <div className="max-w-[820px] mx-auto px-6">
        {/* Top Navigation Bar between Home & Legal/Support pages */}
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
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-semibold border transition-colors bg-[#FCFAF7] text-[#2D4734] border-[#D8E2D8] hover:bg-white"
            >
              <CreditCard className="w-3.5 h-3.5" />
              <span>Pricing</span>
            </a>
            <a
              href="/faq"
              onClick={(e) => handleLinkClick(e, 'faq')}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-semibold border transition-colors bg-[#FCFAF7] text-[#2D4734] border-[#D8E2D8] hover:bg-white"
            >
              <HelpCircle className="w-3.5 h-3.5" />
              <span>FAQ</span>
            </a>
            <a
              href="/blog"
              onClick={(e) => handleLinkClick(e, 'blog')}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-semibold border transition-colors bg-[#FCFAF7] text-[#2D4734] border-[#D8E2D8] hover:bg-white"
            >
              <span>Blog</span>
            </a>
            <a
              href="/privacy"
              onClick={(e) => handleLinkClick(e, 'privacy')}
              className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-semibold border transition-colors ${
                page === 'privacy'
                  ? 'bg-[#2D4734] text-white border-[#2D4734]'
                  : 'bg-[#FCFAF7] text-[#2D4734] border-[#D8E2D8] hover:bg-white'
              }`}
            >
              <Shield className="w-3.5 h-3.5" />
              <span>Privacy Policy</span>
            </a>
            <a
              href="/terms"
              onClick={(e) => handleLinkClick(e, 'terms')}
              className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-semibold border transition-colors ${
                page === 'terms'
                  ? 'bg-[#2D4734] text-white border-[#2D4734]'
                  : 'bg-[#FCFAF7] text-[#2D4734] border-[#D8E2D8] hover:bg-white'
              }`}
            >
              <FileText className="w-3.5 h-3.5" />
              <span>Terms of Use</span>
            </a>
            <a
              href="/support"
              onClick={(e) => handleLinkClick(e, 'support')}
              className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-semibold border transition-colors ${
                page === 'support'
                  ? 'bg-[#2D4734] text-white border-[#2D4734]'
                  : 'bg-[#FCFAF7] text-[#2D4734] border-[#D8E2D8] hover:bg-white'
              }`}
            >
              <HelpCircle className="w-3.5 h-3.5" />
              <span>Support</span>
            </a>
          </nav>
        </div>

        {/* Document Content */}
        <article className="leading-[1.65] text-base">
          <p className="font-extrabold text-[#2D4734] mb-2">Famioo</p>

          {page === 'privacy' && (
            <>
              <h1 className="font-serif-editorial text-4xl sm:text-[44px] leading-[1.1] font-normal text-[#1A1A2E] mb-4">
                Privacy Policy
              </h1>
              <p className="text-[#5C574F] mb-6">Last updated: 12 December 2026</p>
              <p className="mb-6">
                Famioo is a private space for your family — your moments, plans and messages are for your family only. This policy explains, in plain words, what we collect, why we need it, and how you stay in control.
              </p>

              <h2 className="font-serif-editorial text-2xl font-bold text-[#1A1A2E] mt-9 mb-3">
                Who we are
              </h2>
              <p className="mb-4">
                Famioo is a private family app — a shared home for one family’s moments, plans, tasks, polls and messages. The Famioo team is responsible for your data. Famioo is operated by Jade Richards, London, United Kingdom. Contact: <EmailLink />. If anything here is unclear, write to <EmailLink />.
              </p>

              <h2 className="font-serif-editorial text-2xl font-bold text-[#1A1A2E] mt-9 mb-3">
                What we collect
              </h2>
              <p className="mb-4">
                We collect what you give us: your name and email address, your family’s name and motto, the photos and videos you add, what you write in moments and chat, your tasks, plans and poll votes, and your app language. We also keep what the app needs to work: your subscription status and plan, whether your free trial has ended, and — once you use the app on a phone — that phone’s push token, so we can notify you. Your password is handled by Firebase and is never stored by Famioo in readable form. If the app crashes or a feature fails, we receive an error report — what went wrong, the app version, device model and operating system — so we can fix it. Error reports do not include your photos, messages, name or email address.
              </p>

              <h2 className="font-serif-editorial text-2xl font-bold text-[#1A1A2E] mt-9 mb-3">
                How we use it
              </h2>
              <p className="mb-4">
                We use your data only to run Famioo for your family: to show your moments, plans and messages to your family and nobody else; to send reminders you asked for; to make your Monthly Recap video; and to manage your 7-day free trial and subscription (Family Plan at £5/month for up to 5 people, or Family Plan Plus at £7/month for up to 8 people). The 7-day free trial starts in-app, one organiser pays for the family, and subscriptions auto-renew unless cancelled in Apple App Store settings. We do not use your family’s photos or messages for advertising, and we do not train any model on them.
              </p>

              <h2 className="font-serif-editorial text-2xl font-bold text-[#1A1A2E] mt-9 mb-3">
                Who we share it with
              </h2>
              <p className="mb-4">
                We share data only with the services that run Famioo: Google Firebase, which stores your account, your family’s data and your photos; an email provider if automatic invite emails are enabled; RevenueCat with the Apple App Store, which handles payment — Famioo never sees your card details; and Sentry, which receives crash and error reports only. Famioo is currently available on iPhone/iOS through the Apple App Store. We do not sell your data, and there are no adverts in the app. Your family’s content is visible to members of your family by design. Media is fetched only for signed-in family members; if a member downloads and shares a file outside the family, that copy is outside Famioo’s control.
              </p>

              <h2 className="font-serif-editorial text-2xl font-bold text-[#1A1A2E] mt-9 mb-3">
                How we keep it safe
              </h2>
              <p className="mb-4">
                Your family’s data can only be read by members of your family — that is enforced by the app’s access rules, not just by the screens you see. Data travels over encrypted connections and is stored by Google Firebase, which encrypts stored data. Photos and videos are fetched only after sign-in and are checked against family membership. One honest limit: if a member downloads a file and shares that copy outside the family, Famioo cannot control or recall it.
              </p>

              <h2 className="font-serif-editorial text-2xl font-bold text-[#1A1A2E] mt-9 mb-3">
                Children
              </h2>
              <p className="mb-4">
                Famioo is made for families, including children. A parent or guardian sets up the family and is responsible for the children in it. A child’s photos, name and messages are visible only to that child’s family, like everyone else’s. If you are a parent and want a child’s data removed, write to <EmailLink /> and we will remove it.
              </p>

              <h2 className="font-serif-editorial text-2xl font-bold text-[#1A1A2E] mt-9 mb-3">
                Your rights, and deleting your account
              </h2>
              <p className="mb-8">
                You can ask for a copy of your data, ask us to correct it, or ask us to delete it — write to <EmailLink />. You can delete your account yourself in the app (Profile → Manage my account → Close your account): that deletes your account and your personal data, and if you created the family it deletes the family’s shared data too. If you only leave a family instead, the family’s shared memories stay with the family — that is how leaving works. Famioo follows UK data protection law (UK GDPR). If you are unhappy with how we handled your data, you can complain to the UK Information Commissioner’s Office (ICO).
              </p>

              <p className="text-[#5C574F] pt-6 border-t border-[#D8E2D8]">
                Questions? Email <EmailLink /> or read our{' '}
                <a
                  href="/faq"
                  onClick={(e) => handleLinkClick(e, 'faq')}
                  className="text-[#2D4734] underline underline-offset-2 hover:text-[#5A7A61] font-medium"
                >
                  Famioo FAQ
                </a>
                .
              </p>
            </>
          )}

          {page === 'terms' && (
            <>
              <h1 className="font-serif-editorial text-4xl sm:text-[44px] leading-[1.1] font-normal text-[#1A1A2E] mb-4">
                Terms of Use
              </h1>
              <p className="text-[#5C574F] mb-6">Last updated: 12 December 2026</p>
              <p className="mb-6">
                These terms are the agreement between you and Famioo for using the app. They are written in plain words. If you do not agree with them, please do not use Famioo.
              </p>

              <h2 className="font-serif-editorial text-2xl font-bold text-[#1A1A2E] mt-9 mb-3">
                What Famioo is
              </h2>
              <p className="mb-4">
                Famioo is a private iPhone/iOS app for one family at a time: a shared home for your moments, plans, tasks, polls and messages. It is not a public social network — nothing you post in Famioo is public, and nobody outside your family can see it. Famioo is available via the Apple App Store (Android is not yet available).
              </p>

              <h2 className="font-serif-editorial text-2xl font-bold text-[#1A1A2E] mt-9 mb-3">
                Your account and family
              </h2>
              <p className="mb-4">
                Famioo accounts are created and accessed in the iPhone app only, and you are responsible for keeping your password safe. The person who creates a family is its organiser: they can invite members and pay for the subscription — invited family members do not each need to subscribe. A family on the Family Plan can have up to 5 people in total (including the organiser); on Family Plan Plus, up to 8 people in total (including the organiser). Do not share your account with people outside your family.
              </p>

              <h2 className="font-serif-editorial text-2xl font-bold text-[#1A1A2E] mt-9 mb-3">
                Free trial and paying
              </h2>
              <p className="mb-4">
                Famioo’s 7-day free trial starts in-app. One organiser pays for the family: after the trial, Famioo costs £5 a month on the Family Plan (up to 5 people total, including the organiser) or £7 a month on Family Plan Plus (up to 8 people total, including the organiser). Prices may vary by App Store territory. You pay through the Apple App Store, not through Famioo directly, and your trial and billing are managed there. Your subscription auto-renews unless cancelled in App Store settings. Prices may change in future; if they do, we will tell you before the new price applies.
              </p>

              <h2 className="font-serif-editorial text-2xl font-bold text-[#1A1A2E] mt-9 mb-3">
                Cancelling
              </h2>
              <p className="mb-4">
                You can cancel your subscription at any time in your Apple App Store subscription settings — Famioo cannot cancel it for you, because Apple holds the payment. Subscriptions auto-renew unless cancelled in App Store settings. You keep access until the end of the period you have already paid for. Cancelling does not delete your account or your family’s data; deleting your account does (see below).
              </p>

              <h2 className="font-serif-editorial text-2xl font-bold text-[#1A1A2E] mt-9 mb-3">
                Your content
              </h2>
              <p className="mb-4">
                Your family owns what it posts in Famioo. Only share photos, videos and words that you have the right to share, and that belong in a family space. Do not post anything illegal, harmful, or that harasses anyone. We may remove content that breaks these terms, and we may close an account that keeps breaking them.
              </p>

              <h2 className="font-serif-editorial text-2xl font-bold text-[#1A1A2E] mt-9 mb-3">
                Deleting your account
              </h2>
              <p className="mb-4">
                You can delete your account in the app (Profile → Manage my account → Close your account). Deleting your account deletes your personal data. If you created the family, it also deletes the family’s shared data — the other members’ accounts stay, but the family itself is gone. If you only leave a family (Profile → Leave family), the family and its shared memories stay, and you can re-join later with a new invite. Deleting your account does not cancel your Apple App Store subscription — cancel that separately in App Store settings (see Cancelling above).
              </p>

              <h2 className="font-serif-editorial text-2xl font-bold text-[#1A1A2E] mt-9 mb-3">
                Changes, and how to reach us
              </h2>
              <p className="mb-8">
                We may update these terms when Famioo changes; if we do, we will tell you in the app, and continuing to use Famioo means you accept the new terms. Famioo is provided as it is: we work to keep it running, but we cannot promise it will never be interrupted. Questions? Write to <EmailLink />.
              </p>

              <p className="text-[#5C574F] pt-6 border-t border-[#D8E2D8]">
                Questions? Email <EmailLink /> ·{' '}
                <a
                  href="/pricing"
                  onClick={(e) => handleLinkClick(e, 'pricing')}
                  className="text-[#2D4734] underline underline-offset-2 hover:text-[#5A7A61] font-medium"
                >
                  View Pricing
                </a>{' '}
                ·{' '}
                <a
                  href="/faq"
                  onClick={(e) => handleLinkClick(e, 'faq')}
                  className="text-[#2D4734] underline underline-offset-2 hover:text-[#5A7A61] font-medium"
                >
                  Read FAQ
                </a>
              </p>
            </>
          )}

          {page === 'support' && (
            <>
              <h1 className="font-serif-editorial text-4xl sm:text-[44px] leading-[1.1] font-normal text-[#1A1A2E] mb-4">
                Famioo Support
              </h1>
              <p className="mb-6">
                Famioo is a private family social and organiser app for iPhone where families share photos, plans, tasks, polls, chat and memories in one place. See{' '}
                <a
                  href="/pricing"
                  onClick={(e) => handleLinkClick(e, 'pricing')}
                  className="text-[#2D4734] underline underline-offset-2 hover:text-[#5A7A61] font-medium"
                >
                  Famioo Pricing
                </a>{' '}
                or browse all answers in our{' '}
                <a
                  href="/faq"
                  onClick={(e) => handleLinkClick(e, 'faq')}
                  className="text-[#2D4734] underline underline-offset-2 hover:text-[#5A7A61] font-medium"
                >
                  Famioo FAQ
                </a>
                .
              </p>

              <div className="bg-[#FCFAF7] border border-[#D8E2D8] rounded-[20px] p-6 mb-9">
                <h2 className="font-serif-editorial text-2xl font-bold text-[#1A1A2E] mb-2 flex items-center gap-2.5">
                  <Mail className="w-5 h-5 text-[#2D4734]" />
                  <span>Contact us</span>
                </h2>
                <p>
                  Email <EmailLink /> and we will help with your account, family space, subscription or app question.
                </p>
              </div>

              <h2 className="font-serif-editorial text-2xl font-bold text-[#1A1A2E] mt-9 mb-4">
                Common questions
              </h2>

              <div className="space-y-6 mb-8">
                <div>
                  <h3 className="font-serif-editorial text-lg font-bold text-[#1A1A2E] mb-1.5">
                    How do I invite my family?
                  </h3>
                  <p>
                    Create your family space in the iPhone app and share your invite code with the people who belong in your family.
                  </p>
                </div>

                <div>
                  <h3 className="font-serif-editorial text-lg font-bold text-[#1A1A2E] mb-1.5">
                    How do subscriptions work?
                  </h3>
                  <p>
                    Family Plan is £5/month for up to 5 people (including the organiser). Family Plan Plus is £7/month for up to 8 people (including the organiser). Prices may vary by App Store territory. The 7-day free trial starts in-app, one organiser pays for the family (invited members do not need to subscribe), and subscriptions auto-renew unless cancelled in Apple App Store settings. Famioo is launching first on iPhone/iOS; Android is not yet available.{' '}
                    <a
                      href="/pricing"
                      onClick={(e) => handleLinkClick(e, 'pricing')}
                      className="text-[#2D4734] underline underline-offset-2 hover:text-[#5A7A61] font-medium"
                    >
                      See full pricing
                    </a>
                    .
                  </p>
                </div>

                <div>
                  <h3 className="font-serif-editorial text-lg font-bold text-[#1A1A2E] mb-1.5">
                    How do I delete my account?
                  </h3>
                  <p>
                    Open Famioo, go to Profile → Manage my account, then choose Close your account. Deleting your account does not cancel your Apple App Store subscription, so cancel that separately in App Store settings if needed.
                  </p>
                </div>

                <div>
                  <h3 className="font-serif-editorial text-lg font-bold text-[#1A1A2E] mb-1.5">
                    Is Famioo private?
                  </h3>
                  <p>
                    Yes. Famioo is invite-only, with no public feed. Only members of your family space can see your family moments, plans and chat.
                  </p>
                </div>
              </div>

              <p className="text-[#5C574F] pt-6 border-t border-[#D8E2D8]">
                Questions? Email <EmailLink /> or read all answers on our{' '}
                <a
                  href="/faq"
                  onClick={(e) => handleLinkClick(e, 'faq')}
                  className="text-[#2D4734] underline underline-offset-2 hover:text-[#5A7A61] font-medium"
                >
                  FAQ page
                </a>
                .
              </p>
            </>
          )}
        </article>
      </div>
    </main>
  );
};
