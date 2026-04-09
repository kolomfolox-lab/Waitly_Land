import { ArrowRight, CheckCircle2, CreditCard, QrCode, Smartphone } from 'lucide-react';
import { Link } from 'react-router-dom';

import { FallingPattern } from '@/components/ui/falling-pattern';
import { Typewriter } from '@/components/ui/typewriter';
import type { LandingContent } from '@/components/landing/types';

export function LandingHero({ content, locale }: { content: LandingContent; locale: 'ru' | 'uz' }) {
  const heroWords =
    locale === 'uz'
      ? ['QR menyu', 'Waiter App', 'Click / Payme', 'Waitly Control']
      : ['QR-меню', 'Waiter App', 'Click / Payme', 'Waitly Control'];

  const eyebrow = locale === 'uz' ? 'RESTORAN EKOTIZIMI' : 'ЭКОСИСТЕМА ДЛЯ РЕСТОРАНОВ';
  const description =
    locale === 'uz'
      ? 'WAITLY restoranlar uchun innovatsion SaaS-ekotizim: QR stoliklar, online menu, ofitsiantlar ilovasi, Click / Payme checkout va owner dashboard bitta operatsion qatlamda ishlaydi.'
      : 'WAITLY — это SaaS-экосистема для ресторанов: QR-столики, онлайн-меню, приложение официанта, Click / Payme checkout и owner-dashboard работают как один операционный слой.';
  const benefit =
    locale === 'uz'
      ? 'Daromadni to‘g‘ridan-to‘g‘ri mehmon oqimidan yig‘ing va zalni bitta tizimdan boshqaring.'
      : 'Собирайте выручку прямо из гостевого потока и управляйте залом из одной системы.';

  return (
    <section id="hero" className="landing-panel landing-reveal scroll-mt-36 relative overflow-hidden rounded-[36px] px-6 py-10 sm:px-8 lg:px-12 lg:py-14">
      <div className="absolute inset-0 opacity-70">
        <FallingPattern
          color="rgba(255,177,26,0.28)"
          backgroundColor="rgba(5,10,25,0.92)"
          blurIntensity="0.55em"
          duration={210}
          density={1.1}
          className="[mask-image:radial-gradient(circle_at_center,transparent_0%,rgba(0,0,0,0.88)_56%,rgba(0,0,0,1)_100%)]"
        />
      </div>
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,177,26,0.16),transparent_30%),linear-gradient(180deg,rgba(5,10,25,0.16),rgba(5,10,25,0.84))]" />

      <div className="relative grid gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
        <div className="max-w-2xl">
          <div className="inline-flex items-center rounded-full border border-[#ffb11a]/20 bg-[#ffb11a]/10 px-4 py-2 text-xs font-black uppercase tracking-[0.24em] text-[#ffcf66]">
            {eyebrow}
          </div>

          <h1 className="mt-6 text-5xl font-black leading-[0.94] text-white sm:text-6xl lg:text-[6rem]">
            {locale === 'uz' ? 'BUNDAN KO‘PROQ' : 'БОЛЬШЕ ЧЕМ'}
            <span className="mt-2 block text-[#ffb11a]">
              <Typewriter
                text={heroWords}
                speed={65}
                waitTime={1400}
                deleteSpeed={36}
                cursorChar="_"
                cursorClassName="ml-2 text-[#ffcf66]"
                className="inline"
              />
            </span>
          </h1>

          <p className="mt-6 max-w-2xl text-lg leading-9 text-white/74">{description}</p>
          <p className="mt-6 max-w-xl text-base leading-8 text-white/54">{benefit}</p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link
              to="/request-demo"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-[#ffb11a] px-7 py-4 text-sm font-black uppercase tracking-[0.12em] text-[#07111d] shadow-[0_24px_60px_rgba(255,177,26,0.22)] transition hover:brightness-105"
            >
              {locale === 'uz' ? 'Shaxsiy kabinet' : 'Личный кабинет'}
              <ArrowRight className="h-4 w-4" />
            </Link>
            <a
              href="#constructor"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-7 py-4 text-sm font-semibold uppercase tracking-[0.12em] text-white transition hover:bg-white/[0.08]"
            >
              {locale === 'uz' ? 'Konstruktor' : 'Конструктор'}
            </a>
          </div>

          <div className="mt-8 grid gap-3 sm:grid-cols-3">
            {content.heroStats.map((item) => (
              <div key={item.label} className="rounded-[26px] border border-white/10 bg-[#0b1424]/82 px-5 py-5 backdrop-blur-sm">
                <div className="text-3xl font-black text-[#ffb11a]">{item.value}</div>
                <div className="mt-2 text-xs font-semibold uppercase tracking-[0.18em] text-white/42">{item.label}</div>
              </div>
            ))}
          </div>

          <div className="mt-8 space-y-3">
            {content.heroBullets.map((item) => (
              <div key={item} className="flex items-start gap-3 text-sm leading-7 text-white/70">
                <CheckCircle2 className="mt-1 h-5 w-5 shrink-0 text-[#ffcf66]" />
                <span>{item}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-[42rem]">
          <div className="pointer-events-none absolute inset-x-[12%] top-[10%] h-48 rounded-full bg-[radial-gradient(circle,rgba(255,177,26,0.25),rgba(255,177,26,0.08)_48%,transparent_72%)] blur-3xl" />

          <div className="relative rounded-[42px] border border-white/12 bg-[linear-gradient(180deg,#18233a,#10192c)] p-3 shadow-[0_30px_90px_rgba(0,0,0,0.34)]">
            <div className="absolute left-1/2 top-3 h-2 w-22 -translate-x-1/2 rounded-full bg-white/10" />

            <div className="rounded-[32px] border border-white/10 bg-[linear-gradient(180deg,#0e1728,#09111d)] p-5 pt-8">
              <div className="mb-5 flex items-start justify-between gap-4">
                <div>
                  <div className="text-[11px] uppercase tracking-[0.24em] text-white/35">{content.stackBadge}</div>
                  <div className="mt-2 text-[1.95rem] font-bold text-white">{content.stackTitle}</div>
                </div>
                <div className="rounded-full border border-[#ffb11a]/20 bg-[#ffb11a]/10 px-3 py-1 text-xs font-semibold text-[#ffcf66]">
                  {content.stackLive}
                </div>
              </div>

              <div className="grid gap-4">
                <div className="rounded-[24px] border border-white/10 bg-white/[0.04] p-4">
                  <div className="flex items-center justify-between gap-4">
                    <div>
                      <div className="text-sm font-semibold text-white">{content.tableCardTitle}</div>
                      <div className="mt-1 text-sm text-white/48">{content.tableCardSubtitle}</div>
                    </div>
                    <div className="grid h-12 w-12 place-items-center rounded-2xl bg-[#ffb11a]/14">
                      <QrCode className="h-6 w-6 text-[#ffcf66]" />
                    </div>
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="rounded-[24px] border border-white/10 bg-[#0f1d2d] p-4">
                    <div className="flex items-center gap-3">
                      <div className="grid h-11 w-11 place-items-center rounded-2xl bg-[#4da8ff]/16">
                        <Smartphone className="h-5 w-5 text-[#8fd4ff]" />
                      </div>
                      <div>
                        <div className="text-sm font-semibold text-white">{content.waiterCardTitle}</div>
                        <div className="text-sm text-white/44">{content.waiterCardSubtitle}</div>
                      </div>
                    </div>
                    <div className="mt-4 space-y-2 text-sm text-white/62">
                      {content.waiterItems.map((item) => (
                        <div key={item.label} className="flex items-center justify-between rounded-xl bg-white/[0.04] px-3 py-2">
                          <span>{item.label}</span>
                          <span className={item.statusColor}>{item.status}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="rounded-[24px] border border-white/10 bg-[#111f2e] p-4">
                    <div className="flex items-center gap-3">
                      <div className="grid h-11 w-11 place-items-center rounded-2xl bg-[#2dd4bf]/16">
                        <CreditCard className="h-5 w-5 text-[#7ef4df]" />
                      </div>
                      <div>
                        <div className="text-sm font-semibold text-white">{content.paymentCardTitle}</div>
                        <div className="text-sm text-white/44">{content.paymentCardSubtitle}</div>
                      </div>
                    </div>
                    <div className="mt-4 rounded-[20px] border border-white/8 bg-black/15 p-4">
                      <div className="flex items-center justify-between text-sm text-white/56">
                        <span>{content.paymentTotalLabel}</span>
                        <span className="text-white">{content.paymentTotalValue}</span>
                      </div>
                      <div className="mt-3 flex gap-2">
                        {['Click', 'Payme'].map((item) => (
                          <div key={item} className="rounded-full border border-white/10 bg-white/6 px-3 py-1.5 text-xs font-semibold text-white">
                            {item}
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="rounded-[24px] border border-white/10 bg-[linear-gradient(135deg,rgba(255,177,26,0.08),rgba(255,255,255,0.03))] p-4">
                  <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                      <div className="text-sm font-semibold text-white">{content.dashboardCardTitle}</div>
                      <div className="mt-1 text-sm text-white/52">{content.dashboardCardSubtitle}</div>
                    </div>
                    <div className="flex items-center gap-3">
                      {content.dashboardStats.map((item) => (
                        <div key={item.value} className="rounded-[18px] border border-white/10 bg-white/[0.04] px-4 py-3 text-sm text-white/70">
                          <div className="text-white">{item.value}</div>
                          <div className="mt-1 text-xs uppercase tracking-[0.2em] text-white/38">{item.label}</div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
