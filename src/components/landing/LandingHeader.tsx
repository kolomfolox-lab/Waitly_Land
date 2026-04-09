import { ChevronRight, Menu, X } from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router-dom';

import { BrandMark } from '@/components/app/BrandMark';
import type { LandingContent } from '@/components/landing/types';

type LandingHeaderProps = {
  content: LandingContent;
  activeSection: string;
  isScrolled: boolean;
  locale: 'ru' | 'uz';
  setLocale: (locale: 'ru' | 'uz') => void;
};

export function LandingHeader({ content, activeSection, isScrolled, locale, setLocale }: LandingHeaderProps) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <header
      className={`landing-glass-shell fixed left-1/2 top-4 z-40 w-[calc(100%-1.5rem)] max-w-7xl -translate-x-1/2 rounded-[22px] px-5 py-4 transition-all duration-500 ${
        isScrolled ? 'landing-glass-shell-scrolled' : ''
      }`}
    >
      <div className="flex items-center justify-between gap-4">
        <div className="inline-flex items-center rounded-full border border-white/8 bg-white/[0.03] px-3 py-2">
          <BrandMark compact />
        </div>

        <nav className="hidden items-center gap-8 lg:flex">
          {content.navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className={`text-sm font-semibold uppercase tracking-[0.14em] transition ${
                activeSection === item.sectionId ? 'text-white' : 'text-white/54 hover:text-white/80'
              }`}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <div className="inline-flex items-center rounded-full border border-white/10 bg-white/[0.03] p-1">
            <button
              type="button"
              onClick={() => setLocale('ru')}
              className={`rounded-full px-4 py-2 text-xs font-black uppercase tracking-[0.18em] transition ${
                locale === 'ru' ? 'bg-[#ffb11a] text-[#07111d]' : 'text-white/62 hover:text-white'
              }`}
            >
              RU
            </button>
            <button
              type="button"
              onClick={() => setLocale('uz')}
              className={`rounded-full px-4 py-2 text-xs font-black uppercase tracking-[0.18em] transition ${
                locale === 'uz' ? 'bg-[#ffb11a] text-[#07111d]' : 'text-white/62 hover:text-white'
              }`}
            >
              UZ
            </button>
          </div>

          <Link
            to="/request-demo"
            className="inline-flex items-center gap-2 rounded-full bg-[#ffb11a] px-6 py-3 text-sm font-black uppercase tracking-[0.12em] text-[#07111d] transition hover:brightness-105"
          >
            {locale === 'uz' ? 'Demo so‘rash' : 'Запросить демо'}
            <ChevronRight className="h-4 w-4" />
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setIsMobileMenuOpen((current) => !current)}
          className="grid h-10 w-10 place-items-center rounded-full border border-white/10 bg-white/[0.05] text-white transition hover:bg-white/[0.12] lg:hidden"
          aria-label="Toggle navigation"
        >
          {isMobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
        </button>
      </div>

      <div className={`overflow-hidden transition-all duration-300 lg:hidden ${isMobileMenuOpen ? 'max-h-96 pt-4 opacity-100' : 'max-h-0 opacity-0'}`}>
        <div className="mb-3 flex gap-2 border-t border-white/8 pt-4">
          <button
            type="button"
            onClick={() => setLocale('ru')}
            className={`rounded-full px-4 py-2 text-xs font-black uppercase tracking-[0.18em] transition ${
              locale === 'ru' ? 'bg-[#ffb11a] text-[#07111d]' : 'bg-white/[0.05] text-white/72'
            }`}
          >
            RU
          </button>
          <button
            type="button"
            onClick={() => setLocale('uz')}
            className={`rounded-full px-4 py-2 text-xs font-black uppercase tracking-[0.18em] transition ${
              locale === 'uz' ? 'bg-[#ffb11a] text-[#07111d]' : 'bg-white/[0.05] text-white/72'
            }`}
          >
            UZ
          </button>
        </div>

        <nav className="grid gap-2">
          {content.navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setIsMobileMenuOpen(false)}
              className={`rounded-[18px] px-4 py-3 text-sm font-semibold transition ${
                activeSection === item.sectionId
                  ? 'bg-white text-[#07111d]'
                  : 'bg-white/[0.05] text-white/72 hover:bg-white/[0.1] hover:text-white'
              }`}
            >
              {item.label}
            </a>
          ))}
          <Link
            to="/request-demo"
            onClick={() => setIsMobileMenuOpen(false)}
            className="mt-2 inline-flex items-center justify-center rounded-full bg-[#ffb11a] px-6 py-3 text-sm font-black uppercase tracking-[0.12em] text-[#07111d]"
          >
            {locale === 'uz' ? 'Demo so‘rash' : 'Запросить демо'}
          </Link>
        </nav>
      </div>
    </header>
  );
}
