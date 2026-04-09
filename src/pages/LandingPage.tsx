import { useEffect, useState } from 'react';

import { LandingConfigurator } from '@/components/landing/LandingConfigurator';
import { LandingControl } from '@/components/landing/LandingControl';
import { getLandingContent } from '@/components/landing/content';
import { LandingCta } from '@/components/landing/LandingCta';
import { LandingHeader } from '@/components/landing/LandingHeader';
import { LandingHero } from '@/components/landing/LandingHero';
import { LandingModules } from '@/components/landing/LandingModules';
import { LandingStoryScroll } from '@/components/landing/LandingStoryScroll';
import { useLocale } from '@/context/LocaleContext';

export default function LandingPage() {
  const { locale, setLocale } = useLocale();
  const content = getLandingContent(locale);
  const [activeSection, setActiveSection] = useState('ecosystem');
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    setActiveSection('ecosystem');
  }, [content.navItems, locale]);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 24);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const sections = content.navItems
      .map((item) => document.getElementById(item.sectionId))
      .filter((section): section is HTMLElement => Boolean(section));

    if (!sections.length) {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const visibleEntry = entries
          .filter((entry) => entry.isIntersecting)
          .sort((first, second) => second.intersectionRatio - first.intersectionRatio)[0];

        if (visibleEntry?.target?.id) {
          setActiveSection(visibleEntry.target.id);
        }
      },
      {
        rootMargin: '-35% 0px -45% 0px',
        threshold: [0.2, 0.35, 0.55, 0.75],
      },
    );

    sections.forEach((section) => observer.observe(section));

    return () => observer.disconnect();
  }, [content.navItems]);

  return (
    <div className="relative isolate min-h-screen overflow-hidden px-4 pb-10 pt-24 sm:px-6 sm:pt-26 lg:px-8 lg:pt-28">
      <div className="landing-aurora landing-aurora-left" />
      <div className="landing-aurora landing-aurora-right" />

      <div className="mx-auto max-w-7xl">
        <LandingHeader content={content} activeSection={activeSection} isScrolled={isScrolled} locale={locale} setLocale={setLocale} />

        <main className="space-y-8">
          <LandingHero content={content} locale={locale} />

          <section id="ecosystem" className="landing-panel landing-reveal scroll-mt-36 overflow-hidden rounded-[30px] px-6 py-6 sm:px-8">
            <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
              {[
                ['30%', locale === 'uz' ? 'Daromad o‘sishi' : 'Рост выручки', locale === 'uz' ? 'To‘g‘ridan-to‘g‘ri mehmon oqimidan monetizatsiya.' : 'Монетизация прямого гостевого потока.'],
                ['5x', locale === 'uz' ? 'Tezroq checkout' : 'Быстрее checkout', locale === 'uz' ? 'QR va Click / Payme bilan yopilish tezlashadi.' : 'QR и Click / Payme ускоряют закрытие заказа.'],
                ['25%', locale === 'uz' ? 'O‘rtacha chek' : 'Средний чек', locale === 'uz' ? 'Upsell va digital menu tavsiyalari chekni oshiradi.' : 'Upsell и digital menu повышают средний чек.'],
                ['100%', locale === 'uz' ? 'Nazorat' : 'Контроль', locale === 'uz' ? 'Owner uchun barcha zal signallari bitta panelda.' : 'Все сигналы зала у owner в одном окне.'],
              ].map(([value, label, copy]) => (
                <article key={label} className="rounded-[28px] border border-white/10 bg-[#0b1322] px-6 py-7">
                  <div className="text-5xl font-black text-[#ffb11a]">{value}</div>
                  <div className="mt-4 text-2xl font-bold text-white">{label}</div>
                  <p className="mt-3 text-sm leading-7 text-white/56">{copy}</p>
                </article>
              ))}
            </div>
          </section>

          <LandingStoryScroll locale={locale} />
          <LandingModules content={content} />
          <LandingConfigurator locale={locale} />
          <LandingControl content={content} />
          <LandingCta content={content} />
        </main>
      </div>
    </div>
  );
}
