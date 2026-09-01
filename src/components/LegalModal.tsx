import React from 'react';
import { X, Shield, Lock, FileText, Mail, Check } from 'lucide-react';

interface LegalModalProps {
  type: 'privacy' | 'terms' | 'contact' | null;
  onClose: () => void;
}

export const LegalModal: React.FC<LegalModalProps> = ({ type, onClose }) => {
  if (!type) return null;

  return (
    <div className="fixed inset-0 z-50 bg-stone-900/60 backdrop-blur-xs flex items-center justify-center p-4">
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
                {type === 'privacy' && 'Privacy Policy & Data Sanctuary'}
                {type === 'terms' && 'Terms of Service'}
                {type === 'contact' && 'Contact the Famioo Team'}
              </h3>
              <p className="text-xs text-stone-400">
                {type === 'privacy' && 'Last updated: April 2024'}
                {type === 'terms' && 'Household Agreement & Service Standard'}
                {type === 'contact' && 'We typically respond within 2-4 hours'}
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
        <div className="flex-1 overflow-y-auto py-6 space-y-4 text-sm text-[#6B7280] pr-2">
          {type === 'privacy' && (
            <div className="space-y-4">
              <div className="p-4 rounded-xl bg-[#EBF2EC] border border-[#6B8F71]/30 text-xs text-[#5A7A61]">
                <strong>Our Core Promise:</strong> Famioo will never sell your family data, display targeted advertisements, or use your photos to train public generative models. Your memories are solely yours.
              </div>

              <h4 className="font-bold text-[#1A1A2E] text-base">1. Zero-Advertising Model</h4>
              <p>
                Because we charge a simple transparent monthly subscription (£5/mo for the whole household), we do not rely on ad trackers, data brokerage, or behavioral profiling.
              </p>

              <h4 className="font-bold text-[#1A1A2E] text-base">2. Encryption & Safe Vaulting</h4>
              <p>
                All shared photos, calendar events, household chore records, and family chat messages are encrypted both in transit (TLS 1.3) and at rest with AES-256 standard encryption.
              </p>

              <h4 className="font-bold text-[#1A1A2E] text-base">3. Children's Data Protection</h4>
              <p>
                We comply with stringent child safety standards (including GDPR Kids and COPPA). Accounts for younger family members are strictly managed under parental consent.
              </p>

              <h4 className="font-bold text-[#1A1A2E] text-base">4. Data Portability</h4>
              <p>
                You can export your complete family archive (including all high-resolution photos and message history) at any time in standard formats.
              </p>
            </div>
          )}

          {type === 'terms' && (
            <div className="space-y-4">
              <h4 className="font-bold text-[#1A1A2E] text-base">1. Household Subscriptions</h4>
              <p>
                Each subscription covers all members of a single household. There are no per-seat or per-child surcharges.
              </p>

              <h4 className="font-bold text-[#1A1A2E] text-base">2. 14-Day Free Trial</h4>
              <p>
                You may test Famioo free for 14 days. You can cancel at any time directly through the app settings before the trial concludes.
              </p>

              <h4 className="font-bold text-[#1A1A2E] text-base">3. Content Ownership</h4>
              <p>
                You retain 100% intellectual property ownership of all media, text, schedules, and materials uploaded to your Famioo circle.
              </p>
            </div>
          )}

          {type === 'contact' && (
            <div className="space-y-4">
              <p>
                Have questions about setting up your household or need assistance? We'd love to chat.
              </p>

              <div className="bg-[#FAFAF8] p-5 rounded-2xl border border-[#E5E7EB] space-y-3">
                <div className="flex items-center gap-3 text-sm">
                  <Mail className="w-5 h-5 text-[#6B8F71]" />
                  <div>
                    <div className="font-bold text-[#1A1A2E]">Direct Email</div>
                    <a href="mailto:hello@famioo.co.uk" className="text-[#5A7A61] font-semibold hover:underline">
                      hello@famioo.co.uk
                    </a>
                  </div>
                </div>
              </div>

              <div className="p-4 rounded-xl bg-[#FAFAF8] border border-[#E5E7EB] text-xs text-stone-500">
                Headquarters: Famioo Ltd, London, United Kingdom.
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="pt-4 border-t border-[#E5E7EB] flex justify-end">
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
