import { CinematicFooter } from '@/components/ui/motion-footer';

export function CinematicFooterSection() {
  return (
    <section id="footer-motion" className="landing-reveal scroll-mt-36 overflow-hidden rounded-[36px]">
      <div className="relative w-full overflow-hidden rounded-[36px] border border-white/10 bg-background">
        <main className="relative z-10 flex min-h-[120vh] w-full flex-col items-center justify-center rounded-b-3xl border-b border-white/10 bg-background px-6 text-white shadow-[0_30px_80px_rgba(0,0,0,0.32)]">
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_center,rgba(255,255,255,0.03)_0%,transparent_60%)]" />
          <div className="text-center">
            <div className="text-xs font-semibold uppercase tracking-[0.28em] text-[#8fd4ff]">Cinematic footer demo</div>
            <h2 className="landing-gradient-title mt-5 text-4xl font-black tracking-[0.1em] sm:text-5xl">
              Scroll down to reveal the Waitly footer
            </h2>
            <p className="mx-auto mt-5 max-w-2xl text-base leading-8 text-white/64">
              This block turns the ending of the landing into a product scene instead of a dead flat footer.
            </p>
          </div>
          <div className="mt-10 h-32 w-px bg-gradient-to-b from-neutral-400 to-transparent" />
        </main>
        <CinematicFooter />
      </div>
    </section>
  );
}
