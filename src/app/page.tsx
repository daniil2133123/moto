"use client";

import { useState } from "react";

export default function Home() {
  const [form, setForm] = useState({ name: "", phone: "", service: "" });
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      const res = await fetch("/api/send-lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (!res.ok) throw new Error();
      setSent(true);
      setForm({ name: "", phone: "", service: "" });
    } catch {
      setError("Ошибка. Пожалуйста, позвоните нам напрямую.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-[#e5e5e5] text-[#111111] font-sans antialiased selection:bg-[#ea580c] selection:text-white">
      
      {/* ВЕРХНЯЯ ТЕХНИЧЕСКАЯ ЛЕНТА */}
      <div className="bg-[#111111] px-4 py-2 text-center text-[10px] font-mono font-bold uppercase tracking-[0.2em] text-white sm:text-xs">
        <span className="text-[#ea580c]">●</span> Гаражная, 12 &nbsp;|&nbsp; Пн–Сб 10:00–20:00 &nbsp;|&nbsp; Работаю сам
      </div>

      {/* ШАПКА */}
      <header className="sticky top-0 z-50 border-b-2 border-[#111111] bg-[#e5e5e5]/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-3 sm:px-6">
          <div className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center bg-[#111111] font-mono text-lg font-black text-white">
              M
            </div>
            <span className="text-lg font-black uppercase tracking-tighter sm:text-xl">
              МотоМастер
            </span>
          </div>
          <a
            href="tel:+79991234567"
            className="border-2 border-[#111111] bg-[#111111] px-4 py-2 font-mono text-xs font-bold text-white transition-colors hover:bg-[#ea580c] hover:border-[#ea580c] sm:text-sm"
          >
            +7 999 123-45-67
          </a>
        </div>
      </header>

      {/* ГЛАВНЫЙ ЭКРАН */}
      <section className="border-b-2 border-[#111111] bg-[#f0f0f0]">
        <div className="mx-auto grid max-w-5xl gap-10 px-4 py-16 sm:px-6 md:grid-cols-[1.2fr_1fr] md:items-center md:py-24">
          <div>
            <div className="mb-4 inline-block border border-[#111111]/30 bg-[#e5e5e5] px-2 py-1 font-mono text-[10px] font-bold uppercase tracking-wider">
              Мастерская на Гаражной
            </div>
            <h1 className="text-4xl font-black uppercase leading-[0.9] tracking-tighter sm:text-6xl md:text-7xl">
              Ремонт <br />
              мопедов <br />
              <span className="text-[#ea580c]">без понтов</span>
            </h1>
            <p className="mt-6 max-w-md text-base font-medium leading-relaxed text-[#111111]/70">
              Чиню всё: от планового ТО до сложного ремонта двигателя. Работаю сам, поэтому и цены человеческие. Скажу точную стоимость до начала работ.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a
                href="#contact"
                className="border-2 border-[#111111] bg-[#ea580c] px-6 py-3 text-center font-bold uppercase tracking-wider text-white shadow-[4px_4px_0_0_#111111] transition-all hover:-translate-y-0.5 hover:translate-x-0.5 hover:shadow-none"
              >
                Оставить заявку
              </a>
              <a
                href="#services"
                className="border-2 border-[#111111] bg-transparent px-6 py-3 text-center font-bold uppercase tracking-wider transition-colors hover:bg-[#111111]/5"
              >
                Прайс-лист
              </a>
            </div>
          </div>

          {/* Фото-заглушка */}
          <div className="relative">
            <div className="aspect-[4/3] w-full border-2 border-[#111111] bg-[#d4d4d4] p-2">
              <div className="flex h-full w-full flex-col items-center justify-center border border-[#111111]/20 bg-[#e5e5e5]">
                <svg className="h-16 w-16 text-[#111111]/20" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M11.42 15.17L17.25 21A2.652 2.652 0 0021 17.25l-5.877-5.877M11.42 15.17l2.496-3.03c.317-.384.74-.626 1.208-.766M11.42 15.17l-4.655 5.653a2.548 2.548 0 11-3.586-3.586l6.837-5.63m5.108-.233c.55-.164 1.163-.188 1.743-.14a4.5 4.5 0 004.486-6.336l-3.276 3.277a3.004 3.004 0 01-2.25-2.25l3.276-3.276a4.5 4.5 0 00-6.336 4.486c.091 1.076-.071 2.264-.904 2.95l-.102.085m-1.745 1.437L5.909 7.5H4.5L2.25 3.75l1.5-1.5L7.5 4.5v1.409l4.26 4.26m-1.745 1.437l1.745-1.437m6.615 8.206L15.75 15.75M4.867 19.125h.008v.008h-.008v-.008z" />
                </svg>
                <span className="mt-4 font-mono text-xs font-bold uppercase tracking-widest text-[#111111]/40">
                  [ Фото гаража ]
                </span>
              </div>
            </div>
            {/* Декоративный уголок */}
            <div className="absolute -bottom-3 -right-3 h-12 w-12 border-b-2 border-r-2 border-[#ea580c]" />
          </div>
        </div>
      </section>

      {/* СТАТИСТИКА */}
      <section className="border-b-2 border-[#111111] bg-[#111111] text-white">
        <div className="mx-auto grid max-w-5xl grid-cols-2 sm:grid-cols-4">
          {[
            { n: "8 лет", l: "в гараже" },
            { n: "300+", l: "мопедов" },
            { n: "0 ₽", l: "диагностика" },
            { n: "1 год", l: "гарантия" },
          ].map((s, i) => (
            <div key={i} className={`px-4 py-6 text-center ${i !== 3 ? 'border-r border-white/10' : ''} ${i < 2 ? 'border-b border-white/10 sm:border-b-0' : ''}`}>
              <p className="font-mono text-2xl font-black text-[#ea580c] sm:text-3xl">{s.n}</p>
              <p className="mt-1 text-[10px] font-bold uppercase tracking-widest text-white/60 sm:text-xs">{s.l}</p>
            </div>
          ))}
        </div>
      </section>

      {/* УСЛУГИ (ПРАЙС) */}
      <section id="services" className="border-b-2 border-[#111111]">
        <div className="mx-auto max-w-5xl px-4 py-16 sm:px-6">
          <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <h2 className="text-3xl font-black uppercase tracking-tighter sm:text-4xl">
                Прайс-лист
              </h2>
              <p className="mt-2 text-sm font-medium text-[#111111]/60">
                Точная цена — после бесплатной диагностики.
              </p>
            </div>
            <span className="hidden font-mono text-xs font-bold uppercase tracking-widest text-[#111111]/40 sm:block">
              актуально на 2024
            </span>
          </div>

          <div className="border-2 border-[#111111] bg-[#f0f0f0]">
            {[
              { name: "Замена масла и фильтров", desc: "Плановое ТО двигателя", price: "от 500 ₽" },
              { name: "Настройка карбюратора", desc: "Чистка, регулировка подачи", price: "от 800 ₽" },
              { name: "Шиномонтаж", desc: "Замена камеры и покрышки", price: "от 600 ₽" },
              { name: "Ремонт электрики", desc: "Проводка, катушка, фары", price: "от 700 ₽" },
              { name: "Ремонт двигателя", desc: "Замена поршневой, колец", price: "от 1500 ₽" },
              { name: "Полное ТО", desc: "Комплексная замена расходников", price: "от 2000 ₽" },
            ].map((item, i) => (
              <div
                key={i}
                className={`flex flex-col justify-between gap-2 px-4 py-4 transition-colors hover:bg-[#111111] hover:text-white sm:flex-row sm:items-center sm:px-6 ${
                  i !== 5 ? "border-b-2 border-[#111111]" : ""
                }`}
              >
                <div>
                  <p className="text-base font-bold sm:text-lg">{item.name}</p>
                  <p className="text-xs font-medium opacity-60">{item.desc}</p>
                </div>
                <div className="flex items-center justify-between sm:justify-end sm:gap-6">
                  <span className="font-mono text-lg font-black text-[#ea580c]">{item.price}</span>
                  <span className="hidden font-mono text-xs opacity-40 sm:inline-block">→</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ОТЗЫВЫ */}
      <section className="border-b-2 border-[#111111] bg-[#f0f0f0]">
        <div className="mx-auto max-w-5xl px-4 py-16 sm:px-6">
          <h2 className="mb-8 text-3xl font-black uppercase tracking-tighter sm:text-4xl">
            Говорят клиенты
          </h2>
          <div className="grid gap-4 sm:grid-cols-3">
            {[
              { text: "Приехал на сломанном, уехал своим ходом через 2 часа. Позвонил через неделю — спросил, всё ли ок. Так делают только те, кто переживает.", name: "Сергей" },
              { text: "Другой сервис насчитал 8000. Тут посмотрели, сказали: проводка, 700р. Починили за час. С тех пор только к нему.", name: "Костя" },
              { text: "Боялась отдавать мопед сына, везде накручивают. Тут всё показали, объяснили, ещё и научили масло проверять.", name: "Наталья" },
            ].map((r, i) => (
              <div key={i} className="border-2 border-[#111111] bg-[#e5e5e5] p-5">
                <p className="text-sm font-medium leading-relaxed">«{r.text}»</p>
                <p className="mt-4 border-t border-[#111111]/20 pt-2 font-mono text-xs font-bold uppercase">— {r.name}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* КОНТАКТЫ И ФОРМА */}
      <section id="contact" className="bg-[#e5e5e5]">
        <div className="mx-auto grid max-w-5xl md:grid-cols-2">
          
          {/* Левая часть: Контакты */}
          <div className="border-b-2 border-[#111111] p-6 sm:p-10 md:border-b-0 md:border-r-2">
            <h2 className="text-3xl font-black uppercase tracking-tighter sm:text-4xl">Контакты</h2>
            <p className="mt-4 text-base font-medium leading-relaxed text-[#111111]/70">
              Если не отвечаю на звонок — значит руки в масле. Перезвоню сам. Или оставь заявку, я наберу.
            </p>

            <div className="mt-10 space-y-6">
              <div>
                <p className="font-mono text-xs font-bold uppercase tracking-widest text-[#111111]/40">Адрес</p>
                <p className="mt-1 text-lg font-bold">ул. Гаражная, 12</p>
                <p className="text-sm font-medium text-[#111111]/60">Въезд с торца здания, ищи вывеску</p>
              </div>
              <div>
                <p className="font-mono text-xs font-bold uppercase tracking-widest text-[#111111]/40">Режим работы</p>
                <p className="mt-1 text-lg font-bold">Пн–Сб · 10:00–20:00</p>
                <p className="text-sm font-medium text-[#111111]/60">Воскресенье — по записи</p>
              </div>
              <div>
                <p className="font-mono text-xs font-bold uppercase tracking-widest text-[#111111]/40">Телефон</p>
                <a href="tel:+79991234567" className="mt-1 block text-2xl font-black text-[#ea580c] hover:underline">
                  +7 999 123-45-67
                </a>
              </div>
            </div>
          </div>

          {/* Правая часть: Форма */}
          <div className="p-6 sm:p-10">
            {sent ? (
              <div className="flex h-full flex-col items-center justify-center border-2 border-[#111111] bg-[#f0f0f0] p-8 text-center">
                <div className="mb-4 flex h-12 w-12 items-center justify-center border-2 border-[#111111] bg-[#ea580c] text-white">
                  <span className="text-2xl">✓</span>
                </div>
                <h3 className="text-2xl font-black uppercase">Заявка принята</h3>
                <p className="mt-2 text-sm font-medium text-[#111111]/70">Перезвоню в течение 15 минут.</p>
                <button
                  onClick={() => setSent(false)}
                  className="mt-6 border-2 border-[#111111] px-4 py-2 font-mono text-xs font-bold uppercase transition-colors hover:bg-[#111111] hover:text-white"
                >
                  Ещё одну
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex h-full flex-col justify-center">
                <h3 className="mb-6 text-2xl font-black uppercase">Оставить заявку</h3>
                <div className="space-y-5">
                  <div>
                    <label className="mb-1 block font-mono text-[10px] font-bold uppercase tracking-widest">Ваше имя</label>
                    <input
                      type="text"
                      name="name"
                      value={form.name}
                      onChange={handleChange}
                      required
                      placeholder="Иван"
                      className="w-full border-2 border-[#111111] bg-[#f0f0f0] px-3 py-2.5 text-base font-medium outline-none transition-colors focus:border-[#ea580c] focus:bg-white"
                    />
                  </div>
                  <div>
                    <label className="mb-1 block font-mono text-[10px] font-bold uppercase tracking-widest">Телефон</label>
                    <input
                      type="tel"
                      name="phone"
                      value={form.phone}
                      onChange={handleChange}
                      required
                      placeholder="+7 (999) 000-00-00"
                      className="w-full border-2 border-[#111111] bg-[#f0f0f0] px-3 py-2.5 text-base font-medium outline-none transition-colors focus:border-[#ea580c] focus:bg-white"
                    />
                  </div>
                  <div>
                    <label className="mb-1 block font-mono text-[10px] font-bold uppercase tracking-widest">Что нужно сделать?</label>
                    <select
                      name="service"
                      value={form.service}
                      onChange={handleChange}
                      className="w-full cursor-pointer border-2 border-[#111111] bg-[#f0f0f0] px-3 py-2.5 text-base font-medium outline-none transition-colors focus:border-[#ea580c] focus:bg-white"
                    >
                      <option value="">Выберите услугу</option>
                      <option>Двигатель</option>
                      <option>Ходовая / шины</option>
                      <option>Электрика</option>
                      <option>Плановое ТО</option>
                      <option>Другое</option>
                    </select>
                  </div>
                </div>

                {error && <p className="mt-4 text-sm font-bold text-red-600">{error}</p>}

                <button
                  type="submit"
                  disabled={loading}
                  className="mt-6 w-full border-2 border-[#111111] bg-[#111111] px-4 py-3.5 font-bold uppercase tracking-wider text-white transition-all hover:bg-[#ea580c] hover:border-[#ea580c] disabled:opacity-50"
                >
                  {loading ? "Отправка..." : "Записаться на ремонт"}
                </button>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* ПОДВАЛ */}
      <footer className="border-t-2 border-[#111111] bg-[#111111] py-6">
        <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-3 px-4 text-xs font-medium text-white/50 sm:flex-row sm:px-6">
          <p className="font-mono font-bold uppercase tracking-widest">© 2026 МотоМастер</p>
          <p>Сделано для тех, кто на двух колёсах.</p>
        </div>
      </footer>
    </main>
  );
}