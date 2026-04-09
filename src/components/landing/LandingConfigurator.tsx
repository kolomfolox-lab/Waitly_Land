const constructorData = {
  ru: {
    eyebrow: 'Конструктор вашей прибыли',
    title: 'Соберите свой пакет Waitly под формат зала',
    subtitle: 'Выберите нужные модули и соберите экосистему под один ресторан или сеть.',
    periodPrimary: '1 ресторан',
    periodSecondary: 'Сеть',
    offer: 'Готовая архитектура для QR, staff app, checkout и owner control',
    plan: 'CORE',
    price: 'от 0 UZS',
    includes: ['QR-страница заведения', 'Онлайн-меню', 'Стартовый dashboard', 'Быстрый запуск за 1 день'],
    totalLabel: 'Рекомендуемая сборка',
    totalValue: 'Waitly Growth',
    cta: 'Запросить демо',
    cards: [
      ['+ QR', 'QR-столики', 'Меню, вызов официанта и order flow для каждого стола.'],
      ['+ STAFF', 'Waiter App', 'Приём заказов, заметки по столам и статусы в зале.'],
      ['+ PAY', 'Click / Payme', 'Мгновенная оплата без лишних переключений между сервисами.'],
      ['+ MENU', 'Online Menu', 'Публичная digital-витрина ресторана с категориями и фото.'],
      ['+ FEED', 'Reviews', 'Сбор отзывов после оплаты и прямой feedback loop.'],
      ['+ CTRL', 'Waitly Control', 'Выручка, филиалы, столы и команда в одном кабинете.'],
    ],
  },
  uz: {
    eyebrow: 'Foyda konstruktori',
    title: 'Waitly paketini zal formatingizga mos yig‘ing',
    subtitle: 'Kerakli modullarni tanlang va ekotizimni bitta restoran yoki tarmoq uchun sozlang.',
    periodPrimary: '1 restoran',
    periodSecondary: 'Tarmoq',
    offer: 'QR, staff app, checkout va owner control uchun tayyor arxitektura',
    plan: 'CORE',
    price: '0 UZS dan',
    includes: ['QR sahifa', 'Online menu', 'Start dashboard', '1 kunda ishga tushirish'],
    totalLabel: 'Tavsiya etilgan yig‘ma',
    totalValue: 'Waitly Growth',
    cta: 'Demo so‘rash',
    cards: [
      ['+ QR', 'QR stoliklar', 'Har stol uchun menu, call waiter va ordering flow.'],
      ['+ STAFF', 'Waiter App', 'Buyurtma qabul qilish, stol izohlari va zal statuslari.'],
      ['+ PAY', 'Click / Payme', 'Ortiqcha qadamlarsiz tezkor to‘lov ssenariysi.'],
      ['+ MENU', 'Online Menu', 'Kategoriya va foto bilan public digital vitrina.'],
      ['+ FEED', 'Reviews', 'To‘lovdan keyin mehmon feedback loop.'],
      ['+ CTRL', 'Waitly Control', 'Tushum, filiallar, stoliklar va jamoa nazorati.'],
    ],
  },
} as const;

export function LandingConfigurator({ locale }: { locale: 'ru' | 'uz' }) {
  const copy = constructorData[locale];

  return (
    <section id="constructor" className="landing-panel landing-reveal scroll-mt-36 rounded-[36px] px-6 py-10 sm:px-8 lg:px-10">
      <div className="mx-auto max-w-3xl text-center">
        <div className="text-xs font-semibold uppercase tracking-[0.28em] text-[#ffcf66]">{copy.eyebrow}</div>
        <h2 className="mt-4 text-4xl font-black leading-none text-white sm:text-5xl">{copy.title}</h2>
        <p className="mt-4 text-base leading-8 text-white/62">{copy.subtitle}</p>

        <div className="mx-auto mt-8 inline-flex items-center gap-2 rounded-full border border-white/10 bg-[#111b2f] p-2">
          <div className="rounded-full bg-[#ffb11a] px-6 py-2 text-sm font-bold text-[#07111d]">{copy.periodPrimary}</div>
          <div className="rounded-full px-6 py-2 text-sm font-semibold text-white/68">{copy.periodSecondary}</div>
        </div>
        <div className="mt-4 text-sm font-semibold uppercase tracking-[0.18em] text-emerald-300">{copy.offer}</div>
      </div>

      <div className="mt-10 grid gap-6 lg:grid-cols-[0.72fr_1.28fr]">
        <aside className="rounded-[34px] bg-[#ffb11a] p-8 text-[#07111d] shadow-[0_24px_60px_rgba(255,177,26,0.18)]">
          <div className="text-sm font-black uppercase tracking-[0.2em]">{copy.plan}</div>
          <div className="mt-6 text-5xl font-black leading-none">{copy.price}</div>
          <div className="mt-8 space-y-4">
            {copy.includes.map((item) => (
              <div key={item} className="flex items-center gap-3 text-base font-semibold">
                <span className="grid h-6 w-6 place-items-center rounded-full bg-white/70 text-xs">•</span>
                <span>{item}</span>
              </div>
            ))}
          </div>
        </aside>

        <div className="grid gap-4 md:grid-cols-2">
          {copy.cards.map(([price, title, description]) => (
            <article key={title} className="rounded-[28px] border border-white/10 bg-[#0f1930] p-5">
              <div className="text-2xl font-black text-[#ffb11a]">{price}</div>
              <h3 className="mt-3 text-xl font-bold text-white">{title}</h3>
              <p className="mt-3 text-sm leading-7 text-white/58">{description}</p>
            </article>
          ))}
        </div>
      </div>

      <div className="mt-8 flex flex-col gap-4 rounded-[30px] border border-white/10 bg-[#0f1930] px-6 py-6 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <div className="text-xs font-semibold uppercase tracking-[0.24em] text-[#ffcf66]">{copy.totalLabel}</div>
          <div className="mt-3 text-4xl font-black text-white">{copy.totalValue}</div>
        </div>
        <Link
          to="/request-demo"
          className="inline-flex items-center justify-center rounded-full bg-[#ffb11a] px-8 py-4 text-base font-black text-[#07111d] transition hover:brightness-105"
        >
          {copy.cta}
        </Link>
      </div>
    </section>
  );
}
import { Link } from 'react-router-dom';
