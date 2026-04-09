import { GlobePulse } from '@/components/ui/cobe-globe-pulse';

const waitlyMarkers = [
  {
    id: 'tashkent',
    location: [41.31, 69.28] as [number, number],
    delay: 0,
    title: 'Tashkent',
    subtitle: 'QR tables + hall flow',
    metric: '48 tables live',
    position: { left: '24%', top: '28%' },
    align: 'right' as const,
  },
  {
    id: 'moscow',
    location: [55.76, 37.62] as [number, number],
    delay: 0.4,
    title: 'Moscow',
    subtitle: 'Waiter app sync',
    metric: '14 waiters online',
    position: { left: '61%', top: '28%' },
    align: 'left' as const,
  },
  {
    id: 'dubai',
    location: [25.2, 55.27] as [number, number],
    delay: 0.8,
    title: 'Dubai',
    subtitle: 'Instant checkout',
    metric: 'Click / Payme ready',
    position: { left: '44%', top: '57%' },
    align: 'right' as const,
  },
  {
    id: 'london',
    location: [51.51, -0.13] as [number, number],
    delay: 1.2,
    title: 'London',
    subtitle: 'Online menu + reviews',
    metric: '4.9 guest score',
    position: { left: '86%', top: '57%' },
    align: 'left' as const,
  },
];

export function GlobePulseSection() {
  return (
    <section id="globe" className="landing-panel landing-reveal scroll-mt-36 overflow-hidden rounded-[36px] px-6 py-8 sm:px-8 sm:py-10 lg:px-10">
      <div className="grid gap-8 lg:grid-cols-[0.92fr_1.08fr] lg:items-center">
        <div className="max-w-2xl">
          <div className="text-xs font-semibold uppercase tracking-[0.28em] text-[#8fd4ff]">Waitly network pulse</div>
          <h2 className="mt-3 text-3xl font-black text-white sm:text-4xl">
            See how the ecosystem scales across restaurants and cities
          </h2>
          <p className="mt-4 text-base leading-8 text-white/64">
            This globe block is wired for an ecosystem story: QR tables in the venue, waiter app in the hall, payments in the checkout flow and control visibility for operators across locations.
          </p>
          <div className="mt-6 grid gap-3 sm:grid-cols-3">
            {[
              ['4 cities', 'launch-ready geography'],
              ['1 control layer', 'owners keep one operational view'],
              ['Live pulse', 'service motion for product storytelling'],
            ].map(([value, label]) => (
              <div key={value} className="rounded-[24px] border border-white/10 bg-white/[0.04] px-4 py-4">
                <div className="text-2xl font-black text-white">{value}</div>
                <div className="mt-2 text-xs uppercase tracking-[0.18em] text-white/42">{label}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="mx-auto w-full max-w-xl">
          <div className="rounded-[34px] border border-white/10 bg-[radial-gradient(circle_at_center,rgba(56,189,248,0.12),rgba(7,15,24,0.92)_68%)] p-4 shadow-[0_30px_80px_rgba(0,0,0,0.35)]">
            <div className="mb-4 flex items-center justify-between gap-3 rounded-[24px] border border-white/10 bg-white/[0.03] px-4 py-3">
              <div>
                <div className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#8fd4ff]">Operational network</div>
                <div className="mt-1 text-sm text-white/64">Each city shows its own product role inside the Waitly ecosystem.</div>
              </div>
              <div className="text-right">
                <div className="text-xl font-black text-white">4 hubs</div>
                <div className="text-[10px] uppercase tracking-[0.22em] text-white/38">live showcase</div>
              </div>
            </div>
            <GlobePulse markers={waitlyMarkers} className="mx-auto max-w-md" />
          </div>
        </div>
      </div>
    </section>
  );
}
