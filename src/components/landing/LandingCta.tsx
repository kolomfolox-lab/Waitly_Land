import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

import type { LandingContent } from '@/components/landing/types';

export function LandingCta({ content }: { content: LandingContent }) {
  return (
    <section id="launch" className="landing-panel landing-reveal scroll-mt-36 rounded-[36px] px-6 py-8 sm:px-8 sm:py-10">
      <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
        <div className="max-w-3xl">
          <div className="text-xs font-semibold uppercase tracking-[0.28em] text-[#ffcf66]">{content.readyLabel}</div>
          <h2 className="mt-3 text-3xl font-black text-white sm:text-4xl">{content.finalTitle}</h2>
          <p className="mt-4 text-base leading-8 text-white/64">{content.finalCopy}</p>
          <div className="mt-5 flex flex-wrap gap-2">
            {content.ctaPills.map((item) => (
              <span key={item} className="rounded-full border border-white/10 bg-[#0f1930] px-3 py-2 text-xs font-semibold uppercase tracking-[0.16em] text-white/62">
                {item}
              </span>
            ))}
          </div>
        </div>

        <div className="flex flex-col gap-3 sm:flex-row">
          <Link
            to="/request-demo"
            className="inline-flex items-center justify-center gap-2 rounded-full bg-[#ffb11a] px-6 py-3.5 text-sm font-black uppercase tracking-[0.12em] text-[#07111d] transition hover:brightness-105"
          >
            {content.finalPrimary}
            <ArrowRight className="h-4 w-4" />
          </Link>
          <a
            href="#modules"
            className="inline-flex items-center justify-center gap-2 rounded-full border border-white/10 bg-white/6 px-6 py-3.5 text-sm font-semibold uppercase tracking-[0.12em] text-white transition hover:bg-white/12"
          >
            {content.finalSecondary}
          </a>
        </div>
      </div>
    </section>
  );
}
