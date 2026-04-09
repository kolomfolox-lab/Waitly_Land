import { CreditCard, LayoutDashboard, MessageSquareText, QrCode, Smartphone } from 'lucide-react';

import { ContainerScroll } from '@/components/ui/container-scroll-animation';

const moduleCards = [
  {
    icon: QrCode,
    title: 'QR Tables',
    copy: 'Scan to open the exact table, menu and service actions.',
  },
  {
    icon: Smartphone,
    title: 'Waiter App',
    copy: 'Orders land instantly on the floor with notes and statuses.',
  },
  {
    icon: CreditCard,
    title: 'Click + Payme',
    copy: 'Checkout closes inside the same guest flow without extra friction.',
  },
  {
    icon: LayoutDashboard,
    title: 'Waitly Control',
    copy: 'Owners watch tables, team and revenue from one control surface.',
  },
];

const reviewCards = [
  {
    title: 'Guest review loop',
    copy: 'Feedback arrives right after payment while service is still fresh.',
  },
  {
    title: 'Online menu layer',
    copy: 'Public menu stays branded, visual and ready to convert.',
  },
];

export function HeroScrollProductDemo() {
  return (
    <section className="landing-panel landing-reveal scroll-mt-36 overflow-hidden rounded-[36px] px-4 py-8 sm:px-6 lg:px-8" id="product-scroll">
      <ContainerScroll
        titleComponent={
          <div className="mx-auto max-w-4xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.06] px-4 py-2 text-xs font-semibold uppercase tracking-[0.24em] text-[#8fd4ff]">
              Waitly product scroll
            </div>
            <h2 className="landing-gradient-title mt-6 text-4xl font-black leading-[1.02] sm:text-5xl lg:text-[4.8rem]">
              One scroll to see the full restaurant stack
            </h2>
            <p className="mx-auto mt-5 max-w-3xl text-base leading-8 text-white/66 sm:text-lg">
              QR table service, staff operations, instant payments and owner control now sit inside one product surface built for restaurants.
            </p>
          </div>
        }
      >
        <div className="relative h-full w-full overflow-hidden rounded-[24px] border border-white/10 bg-[#060d16]">
          <img
            src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1280&q=72"
            alt="Restaurant interior"
            className="absolute inset-0 h-full w-full object-cover opacity-28"
            draggable={false}
            loading="lazy"
            decoding="async"
          />
          <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(4,8,15,0.35),rgba(4,8,15,0.92)_55%,rgba(4,8,15,0.98))]" />

          <div className="relative flex h-full flex-col">
            <div className="border-b border-white/10 px-5 py-4 md:px-8">
              <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                <div>
                  <div className="text-xs font-semibold uppercase tracking-[0.24em] text-[#8fd4ff]">Guest to control</div>
                  <div className="mt-2 text-2xl font-bold text-white md:text-3xl">Waitly ecosystem preview</div>
                </div>
                <div className="flex flex-wrap gap-2">
                  {['Table 07 live', '4.9 reviews', 'Click / Payme ready'].map((item) => (
                    <span key={item} className="rounded-full border border-white/10 bg-white/[0.06] px-3 py-2 text-xs font-semibold uppercase tracking-[0.16em] text-white/68">
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="grid flex-1 gap-4 p-4 md:grid-cols-[1.2fr_0.8fr] md:p-6">
              <div className="grid gap-4 md:grid-cols-2">
                {moduleCards.map((card, index) => (
                  <article key={card.title} className={`rounded-[26px] border border-white/10 p-5 backdrop-blur-sm ${
                    index === 0
                      ? 'bg-[linear-gradient(145deg,rgba(249,115,96,0.16),rgba(10,18,30,0.82))] md:col-span-2'
                      : 'bg-[linear-gradient(180deg,rgba(255,255,255,0.05),rgba(255,255,255,0.02))]'
                  }`}>
                    <div className="grid h-12 w-12 place-items-center rounded-2xl border border-white/10 bg-black/20">
                      <card.icon className="h-6 w-6 text-white" />
                    </div>
                    <div className="mt-4 text-lg font-bold text-white">{card.title}</div>
                    <p className="mt-2 text-sm leading-7 text-white/64">{card.copy}</p>
                  </article>
                ))}
              </div>

              <div className="flex flex-col gap-4">
                <div className="rounded-[26px] border border-white/10 bg-[linear-gradient(180deg,rgba(56,189,248,0.16),rgba(7,15,24,0.82))] p-5">
                  <div className="flex items-center gap-3">
                    <div className="grid h-12 w-12 place-items-center rounded-2xl border border-white/10 bg-black/20">
                      <MessageSquareText className="h-6 w-6 text-white" />
                    </div>
                    <div>
                      <div className="text-sm font-semibold uppercase tracking-[0.18em] text-[#bcecff]">Service pulse</div>
                      <div className="mt-1 text-xl font-bold text-white">Guest sentiment after checkout</div>
                    </div>
                  </div>
                  <div className="mt-5 space-y-3">
                    {reviewCards.map((card) => (
                      <div key={card.title} className="rounded-[22px] border border-white/10 bg-black/20 px-4 py-4">
                        <div className="text-sm font-semibold text-white">{card.title}</div>
                        <p className="mt-2 text-sm leading-7 text-white/60">{card.copy}</p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="rounded-[26px] border border-white/10 bg-[linear-gradient(180deg,rgba(255,255,255,0.05),rgba(255,255,255,0.02))] p-5">
                  <div className="text-xs font-semibold uppercase tracking-[0.22em] text-white/42">What this block needs</div>
                  <div className="mt-4 grid gap-3">
                    {[
                      'Props are static for now and already aligned to Waitly product messaging.',
                      'No extra provider is required beyond React and framer-motion hooks.',
                      'Responsive behavior scales the 3D card automatically for mobile widths.',
                      'Best placement is inside the public landing between hero and feature explanation.',
                    ].map((item) => (
                      <div key={item} className="rounded-[20px] border border-white/10 bg-black/15 px-4 py-3 text-sm leading-7 text-white/62">
                        {item}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </ContainerScroll>
    </section>
  );
}
