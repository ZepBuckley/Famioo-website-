import React from 'react';
import { X, Shield, FileText, Mail, ExternalLink } from 'lucide-react';

interface LegalModalProps {
  type: 'privacy' | 'terms' | 'contact' | null;
  onClose: () => void;
  onOpenFullPage?: (page: 'privacy' | 'terms' | 'support') => void;
}

export const LegalModal: React.FC<LegalModalProps> = ({
  type,
  onClose,
  onOpenFullPage,
}) => {
  if (!type) return null;

  const fullPageTarget: 'privacy' | 'terms' | 'support' =
    type === 'contact' ? 'support' : type;

  return (
    <div
      className="fixed inset-0 z-50 bg-stone-900/60 backdrop-blur-xs flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        className="bg-white w-full max-w-2xl rounded-3xl p-6 sm:p-8 shadow-2xl border border-[#E5E7EB] relative max-h-[88vh] flex flex-col overflow-hidden animate-in fade-in zoom-in-95 duration-200"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between pb-4 border-b border-[#E5E7EB]">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-full bg-[#EBF2EC] text-[#5A7A61] flex items-center justify-center shadow-2xs">
              {type === 'privacy' && <Shield className="w-4 h-4" />}
              {type === 'terms' && <FileText className="w-4 h-4" />}
              {type === 'contact' && <Mail className="w-4 h-4" />}
            </div>
            <div>
              <h3 className="font-serif-editorial text-xl font-bold text-[#1A1A2E]">
                {type === 'privacy' && 'Privacy Policy'}
                {type === 'terms' && 'Terms of Use'}
                {type === 'contact' && 'Famioo Support'}
              </h3>
              <p className="text-xs text-stone-400">
                {type === 'privacy' && 'Last updated: 12 December 2026'}
                {type === 'terms' && 'Last updated: 12 December 2026'}
                {type === 'contact' && 'Account, family space & subscription help'}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-full text-stone-500 hover:bg-stone-100 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="flex-1 overflow-y-auto py-6 space-y-4 text-sm text-[#5C574F] pr-2 leading-relaxed">
          {type === 'privacy' && (
            <div className="space-y-4">
              <p>
                Famioo is a private space for your family — your moments, plans and messages are for your family only. This policy explains, in plain words, what we collect, why we need it, and how you stay in control.
              </p>

              <h4 className="font-bold text-[#1A1A2E] text-base">Who we are</h4>
              <p>
                Famioo is a private family app — a shared home for one family’s moments, plans, tasks, polls and messages. The Famioo team is responsible for your data. Famioo is operated by Jade Richards, London, United Kingdom. Contact:{' '}
                <a href="mailto:hello@famioo.app" className="text-[#2D4734] font-semibold underline">
                  hello@famioo.app
                </a>
                . If anything here is unclear, write to{' '}
                <a href="mailto:hello@famioo.app" className="text-[#2D4734] font-semibold underline">
                  hello@famioo.app
                </a>
                .
              </p>

              <h4 className="font-bold text-[#1A1A2E] text-base">What we collect</h4>
              <p>
                We collect what you give us: your name and email address, your family’s name and motto, the photos and videos you add, what you write in moments and chat, your tasks, plans and poll votes, and your app language. We also keep what the app needs to work: your subscription status and plan, whether your free trial has ended, and — once you use the app on a phone — that phone’s push token, so we can notify you. Your password is handled by Firebase and is never stored by Famioo in readable form. If the app crashes or a feature fails, we receive an error report — what went wrong, the app version, device model and operating system — so we can fix it. Error reports do not include your photos, messages, name or email address.
              </p>

              <h4 className="font-bold text-[#1A1A2E] text-base">How we use it</h4>
              <p>
                We use your data only to run Famioo for your family: to show your moments, plans and messages to your family and nobody else; to send reminders you asked for; to make your Monthly Recap video; and to manage your 7-day free trial and subscription (Family Plan £5/month up to 5 people, or Family Plan Plus £7/month up to 8 people). The 7-day free trial starts in-app, one organiser pays, and subscriptions auto-renew unless cancelled in App Store settings. We do not use your family’s photos or messages for advertising, and we do not train any model on them.
              </p>

              <h4 className="font-bold text-[#1A1A2E] text-base">Who we share it with</h4>
              <p>
                We share data only with the services that run Famioo: Google Firebase, which stores your account, your family’s data and your photos; an email provider if automatic invite emails are enabled; RevenueCat with the Apple App Store, which handles payment — Famioo never sees your card details; and Sentry, which receives crash and error reports only. We do not sell your data, and there are no adverts in the app.
              </p>

              <h4 className="font-bold text-[#1A1A2E] text-base">Children & your rights</h4>
              <p>
                Famioo follows UK data protection law (UK GDPR). You can ask for a copy of your data, ask us to correct it, or ask us to delete it — write to{' '}
                <a href="mailto:hello@famioo.app" className="text-[#2D4734] font-semibold underline">
                  hello@famioo.app
                </a>
                . You can also delete your account in the app (Profile → Manage my account → Close your account).
              </p>
            </div>
          )}

          {type === 'terms' && (
            <div className="space-y-4">
              <p>
                These terms are the agreement between you and Famioo for using the app. They are written in plain words. If you do not agree with them, please do not use Famioo.
              </p>

              <h4 className="font-bold text-[#1A1A2E] text-base">What Famioo is</h4>
              <p>
                Famioo is a private iPhone/iOS app for one family at a time: a shared home for your moments, plans, tasks, polls and messages. It is available via the Apple App Store (Android is not yet available).
              </p>

              <h4 className="font-bold text-[#1A1A2E] text-base">Your account and family</h4>
              <p>
                Accounts are created and accessed in the iPhone app only. One organiser pays for the family subscription and invited members do not each need to subscribe. A family on the Family Plan can have up to 5 people in total (including the organiser); on Family Plan Plus, up to 8 people in total (including the organiser). Do not share your account with people outside your family.
              </p>

              <h4 className="font-bold text-[#1A1A2E] text-base">Free trial and paying</h4>
              <p>
                The 7-day free trial starts in-app. One organiser pays: after the trial, Famioo costs £5 a month on the Family Plan (up to 5 people) or £7 a month on Family Plan Plus (up to 8 people). Prices may vary by App Store territory. You pay through the Apple App Store, and your subscription auto-renews unless cancelled in App Store settings.
              </p>

              <h4 className="font-bold text-[#1A1A2E] text-base">Cancelling & deleting your account</h4>
              <p>
                You can cancel your subscription at any time in your Apple App Store subscription settings. You can delete your account in the app (Profile → Manage my account → Close your account). Deleting your account does not cancel your App Store subscription — cancel that separately.
              </p>
            </div>
          )}

          {type === 'contact' && (
            <div className="space-y-4">
              <p>
                Famioo is the private iPhone family organiser app for family photos, videos, shared calendar, tasks, polls and chat.
              </p>

              <div className="bg-[#FCFAF7] p-5 rounded-2xl border border-[#D8E2D8] space-y-2">
                <div className="flex items-center gap-3 text-sm">
                  <Mail className="w-5 h-5 text-[#2D4734]" />
                  <div>
                    <div className="font-bold text-[#1A1A2E]">Contact us</div>
                    <p className="text-xs text-[#5C574F]">
                      Email{' '}
                      <a href="mailto:hello@famioo.app" className="text-[#2D4734] font-semibold underline">
                        hello@famioo.app
                      </a>{' '}
                      and we will help with your account, family space, subscription or app question.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="pt-4 border-t border-[#E5E7EB] flex items-center justify-between gap-3">
          {onOpenFullPage ? (
            <button
              type="button"
              onClick={() => {
                onClose();
                onOpenFullPage(fullPageTarget);
              }}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#2D4734] hover:text-[#5A7A61] cursor-pointer"
            >
              <span>Open full page</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </button>
          ) : (
            <div />
          )}

          <button
            type="button"
            onClick={onClose}
            className="px-6 py-2.5 rounded-full bg-[#6B8F71] hover:bg-[#5A7A61] text-white text-xs font-semibold cursor-pointer shadow-xs transition-colors"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};
