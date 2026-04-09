import {
  LayoutDashboard,
  MessageSquareMore,
  ReceiptText,
  ShieldCheck,
  Star,
} from 'lucide-react';

import type { LandingContent } from '@/components/landing/types';

export function LandingControl({ content }: { content: LandingContent }) {
  return (
    <section id="control" className="landing-reveal scroll-mt-36 grid gap-4 lg:grid-cols-[1.08fr_0.92fr]">
      <div className="landing-panel rounded-[34px] p-6 sm:p-8">
        <div className="inline-flex items-center gap-2 rounded-full border border-[#ffb11a]/20 bg-[#ffb11a]/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.24em] text-[#ffcf66]">
          <LayoutDashboard className="h-4 w-4" />
          Waitly Control
        </div>
        <h2 className="mt-5 text-3xl font-black text-white sm:text-4xl">{content.controlTitle}</h2>
        <p className="mt-4 max-w-2xl text-base leading-8 text-white/64">{content.controlCopy}</p>

        <div className="mt-6 grid gap-3 sm:grid-cols-3">
          {content.controlMetrics.map((item) => (
            <div key={item.label} className="rounded-[24px] border border-white/10 bg-[#0f1930] px-4 py-4">
              <div className="text-2xl font-black text-[#ffb11a]">{item.value}</div>
              <div className="mt-2 text-xs uppercase tracking-[0.18em] text-white/42">{item.label}</div>
            </div>
          ))}
        </div>

        <div className="mt-8 grid gap-4 sm:grid-cols-3">
          {content.controlCards.map((item) => (
            <div key={item} className="rounded-[24px] border border-white/10 bg-[#0f1930] p-5 text-sm leading-7 text-white/64">
              <ShieldCheck className="mb-4 h-5 w-5 text-[#ffcf66]" />
              {item}
            </div>
          ))}
        </div>
      </div>

      <div className="landing-panel rounded-[34px] p-6 sm:p-8">
        <div className="flex items-start justify-between gap-4">
          <div>
            <div className="text-xs uppercase tracking-[0.24em] text-white/38">{content.guestLayerLabel}</div>
            <h3 className="mt-3 text-2xl font-bold text-white">{content.menuTitle}</h3>
          </div>
          <MessageSquareMore className="h-6 w-6 text-[#ffcf66]" />
        </div>

        <p className="mt-4 text-sm leading-7 text-white/62">{content.menuCopy}</p>

        <div className="mt-6 space-y-3">
          {content.menuPoints.map((item) => (
            <div key={item} className="flex items-start gap-3 rounded-[24px] border border-white/10 bg-[#0f1930] px-4 py-4 text-sm text-white/66">
              <Star className="mt-0.5 h-4 w-4 shrink-0 text-[#ffcf66]" />
              <span>{item}</span>
            </div>
          ))}
        </div>

        <div className="mt-6 rounded-[28px] border border-white/10 bg-[#0f1930] p-5">
          <div className="flex items-center justify-between gap-3">
            <div>
              <div className="text-sm font-semibold text-white">{content.menuSampleTitle}</div>
              <div className="mt-1 text-sm text-white/50">{content.menuSampleSubtitle}</div>
            </div>
            <ReceiptText className="h-6 w-6 text-[#ffcf66]" />
          </div>
          <div className="mt-5 grid gap-3 sm:grid-cols-2">
            <div className="rounded-[22px] border border-white/10 bg-[#0d1725] p-4">
              <div className="text-sm text-white/46">{content.guestRatingLabel}</div>
              <div className="mt-2 text-3xl font-black text-white">{content.guestRatingValue}</div>
              <div className="mt-2 flex gap-1 text-[#ffd37a]">
                {Array.from({ length: 5 }).map((_, index) => (
                  <Star key={index} className="h-4 w-4 fill-current" />
                ))}
              </div>
            </div>
            <div className="rounded-[22px] border border-white/10 bg-[#0d1725] p-4">
              <div className="text-sm text-white/46">{content.popularDishLabel}</div>
              <div className="mt-2 text-lg font-bold text-white">{content.popularDishValue}</div>
              <div className="mt-2 text-sm text-white/58">{content.popularDishSubtitle}</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
