import React, { useState } from 'react';
import { X, Shield, Lock, ArrowRight, CheckCircle2, KeyRound } from 'lucide-react';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: () => void;
}

export const AuthModal: React.FC<AuthModalProps> = ({
  isOpen,
  onClose,
  onSuccess,
}) => {
  const [tab, setTab] = useState<'signin' | 'code'>('signin');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [familyCode, setFamilyCode] = useState('');
  const [submitted, setSubmitted] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      onSuccess();
      onClose();
      setSubmitted(false);
    }, 1000);
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
      <div
        className="bg-white w-full max-w-md rounded-3xl p-6 sm:p-8 shadow-2xl border border-slate-200/80 relative animate-in fade-in zoom-in-95 duration-200"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          type="button"
          onClick={onClose}
          className="absolute top-6 right-6 p-2 rounded-full text-slate-500 hover:bg-slate-100 transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Header */}
        <div className="text-center mb-6 pt-2">
          <div className="flex items-center justify-center gap-1.5 mb-2">
            <span className="font-serif-editorial text-2xl font-bold text-slate-900">
              Famioo
            </span>
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
          </div>
          <h3 className="font-serif-editorial text-xl font-bold text-slate-900">
            {tab === 'signin' ? 'Welcome to your sanctuary' : 'Join an existing family circle'}
          </h3>
          <p className="text-xs text-slate-500 mt-1">
            Private, ad-free, and encrypted for your household.
          </p>
        </div>

        {/* Tabs */}
        <div className="flex rounded-full bg-slate-100 p-1 mb-6 text-xs font-semibold border border-slate-200/50">
          <button
            type="button"
            onClick={() => setTab('signin')}
            className={`flex-1 py-2 rounded-full transition-all cursor-pointer ${
              tab === 'signin'
                ? 'bg-white text-slate-900 shadow-2xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Email Sign In
          </button>
          <button
            type="button"
            onClick={() => setTab('code')}
            className={`flex-1 py-2 rounded-full transition-all cursor-pointer ${
              tab === 'code'
                ? 'bg-white text-slate-900 shadow-2xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Family Code
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          {tab === 'signin' ? (
            <>
              <div>
                <label className="block text-xs font-semibold text-[#1A1A2E] mb-1">
                  Email Address
                </label>
                <input
                  type="email"
                  required
                  placeholder="parent@household.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-[#FAFAF8] border border-[#E5E7EB] rounded-xl px-3.5 py-2.5 text-sm text-[#1A1A2E] focus:bg-white focus:outline-none focus:border-[#6B8F71] focus:ring-1 focus:ring-[#6B8F71] transition-colors"
                />
              </div>
              <div>
                <div className="flex items-center justify-between mb-1">
                  <label className="text-xs font-semibold text-[#1A1A2E]">
                    Password
                  </label>
                  <a href="#" className="text-[11px] text-[#5A7A61] hover:text-[#6B8F71] hover:underline">
                    Forgot?
                  </a>
                </div>
                <input
                  type="password"
                  required
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full bg-[#FAFAF8] border border-[#E5E7EB] rounded-xl px-3.5 py-2.5 text-sm text-[#1A1A2E] focus:bg-white focus:outline-none focus:border-[#6B8F71] focus:ring-1 focus:ring-[#6B8F71] transition-colors"
                />
              </div>
            </>
          ) : (
            <div>
              <label className="block text-xs font-semibold text-[#1A1A2E] mb-1 flex items-center gap-1">
                <KeyRound className="w-3.5 h-3.5 text-[#6B8F71]" />
                Family Invite Key
              </label>
              <input
                type="text"
                required
                placeholder="e.g. FAM-SMI-8492"
                value={familyCode}
                onChange={(e) => setFamilyCode(e.target.value)}
                className="w-full uppercase font-mono tracking-widest bg-[#FAFAF8] border border-[#E5E7EB] rounded-xl px-3.5 py-2.5 text-sm text-[#1A1A2E] focus:bg-white focus:outline-none focus:border-[#6B8F71] focus:ring-1 focus:ring-[#6B8F71] transition-colors"
              />
              <p className="text-[11px] text-[#6B7280] mt-1">
                Enter the 6-character code sent by your household organizer.
              </p>
            </div>
          )}

          <button
            type="submit"
            disabled={submitted}
            className="w-full py-3.5 rounded-full bg-[#6B8F71] hover:bg-[#5A7A61] text-white text-sm font-semibold flex items-center justify-center gap-2 shadow-xs transition-colors cursor-pointer mt-2"
          >
            {submitted ? (
              <>
                <CheckCircle2 className="w-4 h-4" />
                <span>Entering Sanctuary...</span>
              </>
            ) : (
              <>
                <span>{tab === 'signin' ? 'Sign In to Family Home' : 'Join Family Circle'}</span>
                <ArrowRight className="w-4 h-4" />
              </>
            )}
          </button>
        </form>

        <div className="mt-6 pt-4 border-t border-[#E5E7EB] text-center text-xs text-[#6B7280] flex items-center justify-center gap-1.5">
          <Shield className="w-3.5 h-3.5 text-[#6B8F71]" />
          <span>Private by design. Just for your family.</span>
        </div>
      </div>
    </div>
  );
};
