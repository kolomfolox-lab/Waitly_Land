import { ArrowLeft, ArrowRight, CheckCircle2, Phone, QrCode, ReceiptText, Smartphone } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useMemo, useState } from 'react';

import { BrandMark } from '@/components/app/BrandMark';
import { useLocale } from '@/context/LocaleContext';
import { cn } from '@/lib/utils';

const moduleOptions = {
  ru: [
    'QR-столики',
    'Онлайн-меню',
    'Waiter App',
    'Click / Payme',
    'Waitly Control',
    'Отзывы гостей',
  ],
  uz: ['QR stoliklar', 'Online menu', 'Waiter App', 'Click / Payme', 'Waitly Control', 'Guest reviews'],
} as const;

const pageCopy = {
  ru: {
    back: 'Назад на landing',
    eyebrow: 'Запросить demo',
    title: 'Покажем, как Waitly собирает ресторан в одну систему',
    subtitle:
      'Оставьте контакты, и мы подготовим demo под ваш формат: QR-столики, waiter app, онлайн-меню, моментальная оплата и owner-dashboard.',
    trust: ['15 минут на созвон', 'Под ваш формат зала', 'Сценарий под сеть или одну точку'],
    sectionTitle: 'Что вы увидите на demo',
    sectionText:
      'Мы не показываем абстрактный шаблон. Demo строится вокруг ваших процессов: зал, команда, оплата и owner control.',
    cards: [
      ['QR-гость', 'Меню, вызов официанта и заказ прямо со столика.', QrCode],
      ['Staff flow', 'Официант принимает заказ и видит статусы в реальном времени.', Smartphone],
      ['Checkout', 'Click / Payme закрывают заказ без лишних шагов.', ReceiptText],
    ],
    formTitle: 'Оставьте заявку',
    formText: 'Мы свяжемся с вами и подготовим сценарий demo под ваш ресторан.',
    name: 'Имя',
    restaurant: 'Ресторан / сеть',
    phone: 'Телефон',
    branches: 'Сколько точек?',
    comment: 'Что важно показать на demo?',
    modules: 'Какие модули вас интересуют',
    submit: 'Запросить demo',
    successTitle: 'Заявка принята',
    successText: 'Следующий шаг: мы свяжемся с вами и соберём demo под ваш зал.',
  },
  uz: {
    back: 'Landing sahifasiga qaytish',
    eyebrow: 'Demo so‘rash',
    title: 'Waitly restoraningizni qanday qilib bitta tizimga yig‘ishini ko‘rsatamiz',
    subtitle:
      'Kontaktlaringizni qoldiring, biz sizning format uchun demo tayyorlaymiz: QR stoliklar, waiter app, online menu, tezkor checkout va owner-dashboard.',
    trust: ['15 daqiqalik qo‘ng‘iroq', 'Zal formatingizga mos', 'Tarmoq yoki bitta nuqta uchun'],
    sectionTitle: 'Demo ichida nimalarni ko‘rasiz',
    sectionText:
      'Bu shunchaki shablon emas. Demo sizning haqiqiy jarayonlaringiz atrofida quriladi: zal, jamoa, to‘lov va owner control.',
    cards: [
      ['QR mehmon', 'Menu, waiter chaqirish va stolikdan buyurtma.', QrCode],
      ['Staff flow', 'Ofitsiant buyurtmani qabul qiladi va statuslarni real-time ko‘radi.', Smartphone],
      ['Checkout', 'Click / Payme buyurtmani ortiqcha qadamlarsiz yopadi.', ReceiptText],
    ],
    formTitle: 'So‘rov qoldiring',
    formText: 'Biz siz bilan bog‘lanamiz va restoraningiz uchun demo ssenariy tayyorlaymiz.',
    name: 'Ism',
    restaurant: 'Restoran / tarmoq',
    phone: 'Telefon',
    branches: 'Nechta filial?',
    comment: 'Demo ichida nimani ko‘rsatish muhim?',
    modules: 'Qaysi modullar qiziqtiradi',
    submit: 'Demo so‘rash',
    successTitle: 'So‘rov qabul qilindi',
    successText: 'Keyingi qadam: sizning zalingiz uchun demo ssenariy yig‘amiz.',
  },
} as const;

export default function RequestDemoPage() {
  const { locale } = useLocale();
  const copy = pageCopy[locale];
  const modules = moduleOptions[locale];
  const [selectedModules, setSelectedModules] = useState<string[]>([modules[0], modules[2], modules[3]]);
  const [submitted, setSubmitted] = useState(false);

  const iconCards = useMemo(() => copy.cards, [copy.cards]);

  const toggleModule = (item: string) => {
    setSelectedModules((current) => (current.includes(item) ? current.filter((value) => value !== item) : [...current, item]));
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="min-h-screen bg-[#0b0a0a] text-white">
      <section className="relative overflow-hidden bg-[linear-gradient(135deg,#ff7f66_0%,#ff9578_46%,#fff4ef_100%)] text-[#1a1311]">
        <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between gap-4">
            <div className="rounded-full border border-black/10 bg-white/55 px-3 py-2 backdrop-blur-sm">
              <BrandMark compact />
            </div>
            <Link
              to="/"
              className="inline-flex items-center gap-2 rounded-full border border-black/10 bg-white px-4 py-2 text-sm font-black uppercase tracking-[0.12em] text-[#111] transition hover:bg-black hover:text-white"
            >
              <ArrowLeft className="h-4 w-4" />
              {copy.back}
            </Link>
          </div>

          <div className="grid gap-10 py-16 lg:grid-cols-[1fr_0.95fr] lg:items-end lg:py-20">
            <div className="max-w-3xl">
              <div className="inline-flex rounded-full border border-black/10 bg-white/55 px-4 py-2 text-xs font-black uppercase tracking-[0.24em] text-[#111]">
                {copy.eyebrow}
              </div>
              <h1 className="mt-6 text-5xl font-black leading-[0.94] sm:text-6xl lg:text-[5.5rem]">{copy.title}</h1>
              <p className="mt-6 max-w-2xl text-lg leading-9 text-[#342823]">{copy.subtitle}</p>

              <div className="mt-8 flex flex-wrap gap-3">
                {copy.trust.map((item) => (
                  <div key={item} className="rounded-full border border-black/10 bg-white/60 px-4 py-2 text-sm font-semibold text-[#1f1714]">
                    {item}
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-[32px] border border-black/10 bg-[#101010] p-6 text-white shadow-[0_24px_60px_rgba(0,0,0,0.18)]">
              <div className="flex items-center gap-3">
                <div className="grid h-12 w-12 place-items-center rounded-2xl bg-[#ff7f66]/15 text-[#ff977f]">
                  <Phone className="h-5 w-5" />
                </div>
                <div>
                  <div className="text-sm font-semibold uppercase tracking-[0.18em] text-[#ffb4a4]">{copy.sectionTitle}</div>
                  <div className="mt-1 text-sm leading-7 text-white/60">{copy.sectionText}</div>
                </div>
              </div>

              <div className="mt-6 grid gap-3">
                {iconCards.map(([title, text, Icon]) => (
                  <div key={title} className="rounded-[22px] border border-white/10 bg-white/[0.04] p-4">
                    <div className="flex items-center gap-3">
                      <div className="grid h-10 w-10 place-items-center rounded-2xl bg-[#ff7f66]/12 text-[#ff977f]">
                        <Icon className="h-4 w-4" />
                      </div>
                      <div>
                        <div className="font-semibold text-white">{title}</div>
                        <div className="mt-1 text-sm leading-7 text-white/58">{text}</div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#0b0a0a]">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 py-10 sm:px-6 lg:grid-cols-[0.95fr_1.05fr] lg:px-8 lg:py-14">
          <div className="rounded-[36px] border border-white/10 bg-white p-7 text-[#111] shadow-[0_24px_60px_rgba(0,0,0,0.16)]">
            <div className="text-xs font-black uppercase tracking-[0.24em] text-[#ff7f66]">{copy.formTitle}</div>
            <h2 className="mt-4 text-4xl font-black leading-none">{copy.formText}</h2>

            <div className="mt-8 space-y-4">
              {modules.map((item) => (
                <button
                  key={item}
                  type="button"
                  onClick={() => toggleModule(item)}
                  className={cn(
                    'flex w-full items-center justify-between rounded-[20px] border px-4 py-4 text-left transition',
                    selectedModules.includes(item)
                      ? 'border-[#ff7f66] bg-[#fff3ef] text-[#111]'
                      : 'border-black/10 bg-white text-[#111]/72 hover:border-[#ffb6a8]',
                  )}
                >
                  <span className="font-semibold">{item}</span>
                  <span
                    className={cn(
                      'grid h-6 w-6 place-items-center rounded-full border text-xs',
                      selectedModules.includes(item) ? 'border-[#ff7f66] bg-[#ff7f66] text-white' : 'border-black/12',
                    )}
                  >
                    {selectedModules.includes(item) ? '✓' : ''}
                  </span>
                </button>
              ))}
            </div>
          </div>

          <div className="rounded-[36px] border border-white/10 bg-[#111111] p-7">
            {submitted ? (
              <div className="flex h-full min-h-[34rem] flex-col items-center justify-center text-center">
                <div className="grid h-16 w-16 place-items-center rounded-full bg-[#ff7f66] text-white">
                  <CheckCircle2 className="h-8 w-8" />
                </div>
                <h3 className="mt-6 text-4xl font-black text-white">{copy.successTitle}</h3>
                <p className="mt-4 max-w-lg text-lg leading-8 text-white/64">{copy.successText}</p>
                <Link
                  to="/"
                  className="mt-8 inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-black uppercase tracking-[0.12em] text-[#111]"
                >
                  <ArrowLeft className="h-4 w-4" />
                  {copy.back}
                </Link>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="grid gap-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <label className="grid gap-2 text-sm font-semibold text-white/76">
                    {copy.name}
                    <input className="rounded-[18px] border border-white/10 bg-white/[0.04] px-4 py-4 text-white outline-none transition placeholder:text-white/28 focus:border-[#ff7f66]" placeholder={copy.name} />
                  </label>
                  <label className="grid gap-2 text-sm font-semibold text-white/76">
                    {copy.restaurant}
                    <input className="rounded-[18px] border border-white/10 bg-white/[0.04] px-4 py-4 text-white outline-none transition placeholder:text-white/28 focus:border-[#ff7f66]" placeholder={copy.restaurant} />
                  </label>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <label className="grid gap-2 text-sm font-semibold text-white/76">
                    {copy.phone}
                    <input className="rounded-[18px] border border-white/10 bg-white/[0.04] px-4 py-4 text-white outline-none transition placeholder:text-white/28 focus:border-[#ff7f66]" placeholder="+998" />
                  </label>
                  <label className="grid gap-2 text-sm font-semibold text-white/76">
                    {copy.branches}
                    <input className="rounded-[18px] border border-white/10 bg-white/[0.04] px-4 py-4 text-white outline-none transition placeholder:text-white/28 focus:border-[#ff7f66]" placeholder="1" />
                  </label>
                </div>

                <label className="grid gap-2 text-sm font-semibold text-white/76">
                  {copy.comment}
                  <textarea
                    rows={6}
                    className="rounded-[20px] border border-white/10 bg-white/[0.04] px-4 py-4 text-white outline-none transition placeholder:text-white/28 focus:border-[#ff7f66]"
                    placeholder={copy.comment}
                  />
                </label>

                <div className="rounded-[24px] border border-[#ff7f66]/20 bg-[#ff7f66]/10 px-5 py-4">
                  <div className="text-xs font-black uppercase tracking-[0.2em] text-[#ffb6a8]">{copy.modules}</div>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {selectedModules.map((item) => (
                      <span key={item} className="rounded-full border border-[#ff7f66]/24 bg-black/15 px-3 py-2 text-xs font-semibold uppercase tracking-[0.12em] text-white">
                        {item}
                      </span>
                    ))}
                  </div>
                </div>

                <button
                  type="submit"
                  className="mt-2 inline-flex items-center justify-center gap-2 rounded-full bg-[#ff7f66] px-7 py-4 text-sm font-black uppercase tracking-[0.12em] text-white transition hover:brightness-105"
                >
                  {copy.submit}
                  <ArrowRight className="h-4 w-4" />
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
