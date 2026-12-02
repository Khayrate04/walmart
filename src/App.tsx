import React, { useState } from 'react';
import { ArrowRight, ChevronDown } from 'lucide-react';

const OFFER_LINK = 'https://trksy.org/aff_c?offer_id=1915&aff_id=182131';

const PROGRAM_STEPS = [
  {
    step: 1,
    title: 'Get Started',
    description: 'Click the button below to begin your review journey'
  },
  {
    step: 2,
    title: 'Share Your Details',
    description: 'Provide your email and basic information'
  },
  {
    step: 3,
    title: 'Complete 3-5 Deals',
    description: 'Complete recommended deals tailored for you'
  },
  {
    step: 4,
    title: 'Claim Your Reward',
    description: 'Receive your Walmart reward instantly'
  }
];

const FAQS = [
  {
    question: 'How does the Walmart Review Program work?',
    answer:
      'Click Start Now, enter your email and basic information, and complete 3–5 recommended deals tailored to you. Once verified, your Walmart reward is issued immediately.'
  },
  {
    question: 'How quickly will I receive my Walmart reward?',
    answer:
      'Most participants finish their recommended deals within 15–20 minutes. As soon as your completions are verified, your Walmart digital reward is delivered right away.'
  },
  {
    question: 'Where can I use my Walmart reward?',
    answer:
      'Your Walmart reward can be redeemed online at Walmart.com, inside the Walmart app for pickup or delivery, and at checkout in participating US Walmart stores.'
  },
  {
    question: 'Why do I need to complete 3-5 deals?',
    answer:
      'Partner sponsorships fund the Walmart rewards distributed through the program. Completing 3–5 deals unlocks the full reward value at no program membership fee.'
  },
  {
    question: 'Who is eligible to participate?',
    answer:
      'You must be 18 years or older, reside in an eligible region, and provide valid contact details so your Walmart reward can be delivered without delay.'
  }
];

function WalmartSpark({ className = 'w-5 h-5' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <path d="M12 2.2V6.8" stroke="#FFC220" strokeWidth="2.6" strokeLinecap="round" />
      <path d="M12 17.2V21.8" stroke="#FFC220" strokeWidth="2.6" strokeLinecap="round" />
      <path d="M3.51 7.1L7.5 9.4" stroke="#FFC220" strokeWidth="2.6" strokeLinecap="round" />
      <path d="M16.5 14.6L20.49 16.9" stroke="#FFC220" strokeWidth="2.6" strokeLinecap="round" />
      <path d="M20.49 7.1L16.5 9.4" stroke="#FFC220" strokeWidth="2.6" strokeLinecap="round" />
      <path d="M7.5 14.6L3.51 16.9" stroke="#FFC220" strokeWidth="2.6" strokeLinecap="round" />
    </svg>
  );
}

export default function App() {
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  const toggleFaq = (index: number) => {
    setOpenFaqIndex((prev) => (prev === index ? null : index));
  };

  return (
    <div className="min-h-screen bg-[#f4f7fb] text-slate-900 flex flex-col font-sans selection:bg-[#0071ce] selection:text-white">
      <main className="max-w-xl mx-auto w-full px-4 sm:px-6 pt-8 pb-14 flex-1 space-y-10">
        {/* Compact Walmart Brand Mark */}
        <div className="flex items-center justify-center gap-2.5">
          <span className="w-9 h-9 rounded-xl bg-[#0071ce] flex items-center justify-center shadow-sm">
            <WalmartSpark className="w-5 h-5" />
          </span>
          <span className="text-xl font-bold tracking-tight text-[#004f9a]">
            Walmart
          </span>
        </div>

        {/* Join Our Review Program — 4 Steps */}
        <section aria-labelledby="review-program-heading" className="space-y-4">
          <div className="text-center">
            <h1
              id="review-program-heading"
              className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight text-balance"
            >
              Join Our Review Program
            </h1>
          </div>

          <ol className="space-y-3">
            {PROGRAM_STEPS.map((item) => (
              <li
                key={item.step}
                className="bg-white border border-[#dce6f5] rounded-2xl p-4 sm:p-5 flex items-center gap-4 shadow-[0_2px_10px_rgba(0,79,154,0.05)]"
              >
                <div className="w-10 h-10 rounded-xl bg-[#0071ce] text-white font-mono font-bold text-base flex items-center justify-center shrink-0 tabular-nums">
                  {item.step}
                </div>
                <div className="min-w-0">
                  <h2 className="text-base font-bold text-slate-900 leading-snug">
                    {item.title}
                  </h2>
                  <p className="text-xs sm:text-sm text-slate-600 mt-0.5 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </li>
            ))}
          </ol>

          <div className="pt-2">
            <a
              href={OFFER_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-4 px-6 rounded-xl font-bold text-base tracking-wide text-white bg-[#0071ce] hover:bg-[#005cb3] shadow-[0_8px_24px_rgba(0,113,206,0.28)] flex items-center justify-center gap-2 cursor-pointer transition-all hover:-translate-y-0.5 active:translate-y-0 whitespace-nowrap"
            >
              <span>Start Now</span>
              <ArrowRight className="w-4 h-4 stroke-[2.5]" />
            </a>
          </div>
        </section>

        {/* Frequently Asked Questions */}
        <section aria-labelledby="faq-heading" className="space-y-3">
          <h2
            id="faq-heading"
            className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight text-center"
          >
            Frequently Asked Questions
          </h2>

          <div className="space-y-2.5">
            {FAQS.map((faq, idx) => {
              const isOpen = openFaqIndex === idx;
              return (
                <div
                  key={faq.question}
                  className="bg-white border border-[#dce6f5] rounded-2xl overflow-hidden shadow-[0_2px_8px_rgba(0,79,154,0.04)]"
                >
                  <button
                    type="button"
                    onClick={() => toggleFaq(idx)}
                    aria-expanded={isOpen}
                    className="w-full px-4 py-3.5 flex items-center justify-between gap-4 text-left cursor-pointer hover:bg-[#f0f5fc] transition-colors"
                  >
                    <span className="text-xs sm:text-sm font-semibold text-slate-900">
                      {faq.question}
                    </span>
                    <ChevronDown
                      className={`w-4 h-4 text-[#0071ce] shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>

                  {isOpen && (
                    <div className="px-4 pb-4 pt-2 text-xs sm:text-sm text-slate-600 leading-relaxed border-t border-[#e8eff9]">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>
      </main>

      {/* Quiet Footer */}
      <footer className="mt-auto py-6 px-4 text-center text-xs text-slate-500 font-mono border-t border-[#dce6f5]">
        Walmart Review Program &copy; 2026. Independent Consumer Rewards Promotion.
      </footer>
    </div>
  );
}
