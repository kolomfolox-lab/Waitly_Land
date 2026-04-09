import { Clock3 } from 'lucide-react';

import type { LandingContent } from '@/components/landing/types';

export function LandingFlow({ content }: { content: LandingContent }) {
  return (
    <section id="journey" className="landing-reveal scroll-mt-36 grid gap-4 lg:grid-cols-[0.92fr_1.08fr]">
      <div className="landing-panel rounded-[32px] p-6 sm:p-8">
        <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-2 text-xs uppercase tracking-[0.22em] text-white/48">
          <Clock3 className="h-4 w-4" />
          {content.flowTitle}
        </div>
        <p className="mt-5 max-w-xl text-base leading-8 text-white/68">
          {content.flowSubtitle}
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        {content.flowSteps.map((step) => (
          <div key={step.title} className="landing-panel rounded-[30px] p-6">
            <div className="text-sm font-semibold uppercase tracking-[0.18em] text-[#8fd4ff]">{step.title}</div>
            <p className="mt-4 text-sm leading-7 text-white/62">{step.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
