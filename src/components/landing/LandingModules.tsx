import { ArrowUpRight } from 'lucide-react';

import type { LandingContent } from '@/components/landing/types';

export function LandingModules({ content }: { content: LandingContent }) {
  return (
    <section id="modules" className="landing-panel landing-reveal scroll-mt-36 rounded-[36px] px-6 py-8 sm:px-8 sm:py-10 lg:px-10">
      <div className="max-w-3xl">
        <div className="text-xs font-semibold uppercase tracking-[0.28em] text-[#ffcf66]">{content.modulesLabel}</div>
        <h2 className="mt-3 text-3xl font-black text-white sm:text-4xl">{content.featureTitle}</h2>
        <p className="mt-4 text-base leading-8 text-white/64">{content.featureSubtitle}</p>
      </div>

      <div className="mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {content.features.map((feature) => (
          <article
            key={feature.title}
            className="group relative overflow-hidden rounded-[28px] border border-white/10 bg-[#0f1930] p-6 transition hover:-translate-y-1 hover:border-white/16"
          >
            <div className="grid h-12 w-12 place-items-center rounded-2xl border border-white/10 bg-[#ffb11a]/10">
              <feature.icon className="h-6 w-6 text-[#ffcf66]" />
            </div>

            <h3 className="mt-5 text-xl font-bold text-white">{feature.title}</h3>
            <p className="mt-3 text-sm leading-7 text-white/62">{feature.description}</p>

            <div className="mt-6 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-white/42 transition group-hover:text-[#ffcf66]">
              Product module
              <ArrowUpRight className="h-4 w-4" />
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
