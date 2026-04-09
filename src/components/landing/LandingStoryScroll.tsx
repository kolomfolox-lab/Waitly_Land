import { CreditCard, LayoutDashboard, QrCode, Smartphone, Star } from 'lucide-react';

import { ContainerScroll } from '@/components/ui/container-scroll-animation';

export function LandingStoryScroll({ locale }: { locale: 'ru' | 'uz' }) {
  const copy =
    locale === 'uz'
      ? {
          eyebrow: 'Waitly story',
          title: 'Zaldagi har signal bitta operatsion qatlamga yig‘iladi',
          subtitle: 'QR stolik, ofitsiant ilovasi, to‘lov va owner nazorati bitta mahsulot sahnasida ishlaydi.',
          guest: 'Mehmon qatlami',
          ops: 'Zal operatsiyasi',
          control: 'Control panel',
          tags: ['QR stolik', 'Click / Payme', 'Waiter sync', 'Reviews'],
        }
      : {
          eyebrow: 'Waitly story',
          title: 'Каждый сигнал в зале собирается в один операционный слой',
          subtitle: 'QR-столик, приложение официанта, оплата и owner-контроль работают как одна сцена продукта.',
          guest: 'Гостевой слой',
          ops: 'Операционный слой',
          control: 'Control layer',
          tags: ['QR-столик', 'Click / Payme', 'Waiter sync', 'Reviews'],
        };

  return (
    <section id="story" className="landing-panel landing-reveal scroll-mt-36 overflow-hidden rounded-[36px] px-4 py-8 sm:px-6 lg:px-8">
      <ContainerScroll
        titleComponent={
          <div className="mx-auto max-w-4xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#ffb11a]/20 bg-[#ffb11a]/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.24em] text-[#ffd37a]">
              {copy.eyebrow}
            </div>
            <h2 className="mt-6 text-4xl font-black leading-[1.02] text-white sm:text-5xl lg:text-[4.25rem]">
              {copy.title}
            </h2>
            <p className="mx-auto mt-5 max-w-3xl text-base leading-8 text-white/64 sm:text-lg">{copy.subtitle}</p>
          </div>
        }
      >
        <div className="relative h-full w-full overflow-hidden rounded-[24px] border border-white/10 bg-[#07101d]">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_center,rgba(255,177,26,0.14),transparent_38%),linear-gradient(180deg,rgba(7,16,29,0.2),rgba(7,16,29,0.92))]" />
          <img
            src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1600&q=80"
            alt="Restaurant interior"
            className="absolute inset-0 h-full w-full object-cover opacity-16"
            loading="lazy"
            decoding="async"
            draggable={false}
          />

          <div className="relative z-10 grid h-full gap-4 p-5 md:grid-cols-[1fr_1fr_1fr] md:p-8">
            <article className="rounded-[28px] border border-white/10 bg-[#0d1727]/88 p-5 backdrop-blur-sm">
              <div className="flex items-center gap-3">
                <div className="grid h-11 w-11 place-items-center rounded-2xl bg-[#ffb11a]/15">
                  <QrCode className="h-5 w-5 text-[#ffcf66]" />
                </div>
                <div>
                  <div className="text-xs uppercase tracking-[0.22em] text-white/35">{copy.guest}</div>
                  <div className="mt-1 text-xl font-bold text-white">QR Table 07</div>
                </div>
              </div>
              <div className="mt-5 space-y-3">
                <div className="rounded-[18px] border border-white/10 bg-white/[0.04] px-4 py-3 text-sm text-white/66">
                  Online menu, call waiter, reviews and direct order from the table.
                </div>
                <div className="rounded-[18px] border border-white/10 bg-white/[0.04] px-4 py-3 text-sm text-white/66">
                  Public menu page keeps the restaurant branded and conversion-ready.
                </div>
              </div>
            </article>

            <article className="rounded-[28px] border border-white/10 bg-[#0d1727]/88 p-5 backdrop-blur-sm">
              <div className="flex items-center gap-3">
                <div className="grid h-11 w-11 place-items-center rounded-2xl bg-[#4da8ff]/15">
                  <Smartphone className="h-5 w-5 text-[#8fd4ff]" />
                </div>
                <div>
                  <div className="text-xs uppercase tracking-[0.22em] text-white/35">{copy.ops}</div>
                  <div className="mt-1 text-xl font-bold text-white">Waiter App</div>
                </div>
              </div>
              <div className="mt-5 grid gap-3">
                <div className="flex items-center justify-between rounded-[18px] border border-white/10 bg-white/[0.04] px-4 py-3 text-sm text-white/66">
                  <span>Salmon roll x2</span>
                  <span className="text-[#8fd4ff]">new</span>
                </div>
                <div className="flex items-center justify-between rounded-[18px] border border-white/10 bg-white/[0.04] px-4 py-3 text-sm text-white/66">
                  <span>Table 12 note</span>
                  <span className="text-[#ffcf66]">prep</span>
                </div>
                <div className="flex items-center justify-between rounded-[18px] border border-white/10 bg-white/[0.04] px-4 py-3 text-sm text-white/66">
                  <span>Click / Payme</span>
                  <span className="text-emerald-300">ready</span>
                </div>
              </div>
            </article>

            <article className="rounded-[28px] border border-white/10 bg-[linear-gradient(180deg,rgba(255,177,26,0.10),rgba(255,255,255,0.03))] p-5 backdrop-blur-sm">
              <div className="flex items-center gap-3">
                <div className="grid h-11 w-11 place-items-center rounded-2xl bg-white/10">
                  <LayoutDashboard className="h-5 w-5 text-white" />
                </div>
                <div>
                  <div className="text-xs uppercase tracking-[0.22em] text-white/35">{copy.control}</div>
                  <div className="mt-1 text-xl font-bold text-white">Waitly Control</div>
                </div>
              </div>
              <div className="mt-5 grid gap-3">
                <div className="rounded-[18px] border border-white/10 bg-black/15 px-4 py-4">
                  <div className="text-sm text-white/46">Revenue snapshot</div>
                  <div className="mt-2 text-3xl font-black text-white">265 000 UZS</div>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div className="rounded-[18px] border border-white/10 bg-black/15 px-4 py-4">
                    <div className="flex items-center gap-2 text-white">
                      <CreditCard className="h-4 w-4 text-[#ffcf66]" />
                      <span className="text-sm">Click / Payme</span>
                    </div>
                  </div>
                  <div className="rounded-[18px] border border-white/10 bg-black/15 px-4 py-4">
                    <div className="flex items-center gap-2 text-white">
                      <Star className="h-4 w-4 text-[#ffcf66]" />
                      <span className="text-sm">4.9 reviews</span>
                    </div>
                  </div>
                </div>
                <div className="flex flex-wrap gap-2">
                  {copy.tags.map((item) => (
                    <span key={item} className="rounded-full border border-white/10 bg-black/15 px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-white/62">
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          </div>
        </div>
      </ContainerScroll>
    </section>
  );
}
