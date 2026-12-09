"use client";

import { useState } from "react";

export default function Home() {
  const [form, setForm] = useState({ name: "", phone: "", service: "" });
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState("");
  
  // Состояние для увеличенного фото
  const [activeImage, setActiveImage] = useState<string | null>(null);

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
    <main className="min-h-screen bg-[#e5e5e5] text-[#111111] font-sans antialiased selection:bg-[#ea580c] selection:text-white pb-16 md:pb-0">
      
      {/* ВЕРХНЯЯ ТЕХНИЧЕСКАЯ ЛЕНТА */}
      <div className="bg-[#111111] px-4 py-2 text-center text-[10px] font-mono font-bold uppercase tracking-[0.2em] text-white sm:text-xs">
        <span className="text-[#ea580c]">●</span> Крымская, 65 &nbsp;|&nbsp; Пн–Сб 10:00–20:00 &nbsp;|&nbsp; Работаю сам
      </div>

      {/* ШАПКА */}
      <header className="sticky top-0 z-40 border-b-2 border-[#111111] bg-[#e5e5e5]/95 backdrop-blur-md">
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
            href="tel:+79180397964"
            className="border-2 border-[#111111] bg-[#111111] px-4 py-2 font-mono text-xs font-bold text-white transition-colors hover:bg-[#ea580c] hover:border-[#ea580c] sm:text-sm"
          >
            +7 918 039-79-64
          </a>
        </div>
      </header>

      {/* ГЛАВНЫЙ ЭКРАН */}
      <section className="border-b-2 border-[#111111] bg-[#f0f0f0]">
        <div className="mx-auto grid max-w-5xl gap-10 px-4 py-16 sm:px-6 md:grid-cols-[1.2fr_1fr] md:items-center md:py-24">
          <div>
            <div className="mb-4 inline-block border border-[#111111]/30 bg-[#e5e5e5] px-2 py-1 font-mono text-[10px] font-bold uppercase tracking-wider">
              Мастерская на Крымской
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

          {/* Фото гаража на главной */}
          <div className="relative">
            <div className="aspect-[4/3] w-full border-2 border-[#111111] bg-[#d4d4d4] p-2">
              <img 
                src="/garage.jpg" 
                alt="Наш гараж" 
                className="h-full w-full object-cover border border-[#111111]/20" 
              />
            </div>
            <div className="absolute -bottom-3 -right-3 h-12 w-12 border-b-2 border-r-2 border-[#ea580c]" />
          </div>
        </div>
      </section>

      {/* СТАТИСТИКА */}
      <section className="border-b-2 border-[#111111] bg-[#111111] text-white">
        <div className="mx-auto grid max-w-5xl grid-cols-2 sm:grid-cols-4">
          {[
            { n: "3 года", l: "в гараже" },
            { n: "15+", l: "мопедов" },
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
              актуально на 2026
            </span>
          </div>

          <div className="border-2 border-[#111111] bg-[#f0f0f0]">
            {[
              { name: "Замена масла и фильтров", desc: "Плановое ТО двигателя", price: "от 500 ₽" },
              { name: "Настройка карбюратора", desc: "Чистка, настройка", price: "от 800 ₽" },
              { name: "Шиномонтаж", desc: "Замена камеры и покрышки", price: "от 600 ₽" },
              { name: "Ремонт электрики", desc: "Пайка, прозвон", price: "от 700 ₽" },
              { name: "Ремонт двигателя", desc: "Замена поршневой, колец и полная переборка мотора", price: "от 1500 ₽" },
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

      {/* МОИ ОБЕЩАНИЯ */}
      <section className="border-b-2 border-[#111111] bg-[#f0f0f0]">
        <div className="mx-auto max-w-5xl px-4 py-16 sm:px-6">
          <div className="mb-10 flex items-end justify-between border-b-2 border-[#111111] pb-2">
            <h2 className="text-3xl font-black uppercase tracking-tighter sm:text-4xl">
              Мои обещания
            </h2>
          </div>
          
          <div className="grid gap-6 sm:grid-cols-3">
            <div className="border-2 border-[#111111] bg-[#e5e5e5] p-6">
              <p className="font-mono text-4xl font-black text-[#ea580c] mb-4">01</p>
              <h3 className="text-lg font-bold uppercase mb-2">Честная цена</h3>
              <p className="text-sm font-medium text-[#111111]/70">
                Называю цену до начала ремонта. Если в процессе найдутся скрытые поломки — покажу их лично и только с твоего согласия продолжу работу.
              </p>
            </div>
            
            <div className="border-2 border-[#111111] bg-[#e5e5e5] p-6">
              <p className="font-mono text-4xl font-black text-[#ea580c] mb-4">02</p>
              <h3 className="text-lg font-bold uppercase mb-2">Гарантия</h3>
              <p className="text-sm font-medium text-[#111111]/70">
                Даю гарантию на все работы. Если через неделю застучит то, что я чинил — переделаю за свой счёт, без разговоров и споров.
              </p>
            </div>
            
            <div className="border-2 border-[#111111] bg-[#e5e5e5] p-6">
              <p className="font-mono text-4xl font-black text-[#ea580c] mb-4">03</p>
              <h3 className="text-lg font-bold uppercase mb-2">Один мастер</h3>
              <p className="text-sm font-medium text-[#111111]/70">
                Я не сервис с наемными рабочими. Твой мопед делаю лично я, от начала и до конца. Поэтому и отвечаю за результат лично.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ГАЛЕРЕЯ */}
      <section id="gallery" className="border-b-2 border-[#111111] bg-[#e5e5e5]">
        <div className="mx-auto max-w-5xl px-4 py-16 sm:px-6">
          <div className="mb-8 flex items-end justify-between border-b-2 border-[#111111] pb-2">
            <h2 className="text-3xl font-black uppercase tracking-tighter sm:text-4xl">
              Из мастерской
            </h2>
          </div>

          <div className="grid grid-cols-3 gap-4 sm:grid-cols-4">
            {[
              "/garage.jpg", 
              "/photo1.jpg", 
              "/photo2.jpg",
              "/photo3.jpg",
              "/photo4.jpg",
              "/photo5.jpg",
              "/photo6.jpg",
              "/photo7.jpg",
              "/photo8.jpg",
              "/photo9.jpg",
              "/photo10.jpg",
              "/photo11.jpg",
              "/photo12.jpg",
              "/photo13.jpg",
              "/photo14.jpg",
              "/photo15.jpg", 
            ].map((src, i) => (
              <div 
                key={i} 
                onClick={() => setActiveImage(src)}
                className="group relative aspect-square cursor-pointer overflow-hidden border-2 border-[#111111] bg-[#d4d4d4] p-2 transition-transform hover:-translate-y-1"
              >
                <img 
                  src={src} 
                  alt={`Работа ${i + 1}`} 
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" 
                />
                {/* Иконка увеличительного стекла при наведении */}
                <div className="absolute inset-0 flex items-center justify-center bg-black/40 opacity-0 transition-opacity group-hover:opacity-100">
                  <svg className="h-8 w-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v3m0 0v3m0-3h3m-3 0H7" />
                  </svg>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* КОНТАКТЫ И ФОРМА */}
      <section id="contact" className="bg-[#e5e5e5]">
        <div className="mx-auto grid max-w-5xl md:grid-cols-[1.1fr_1fr] md:items-start">
          
          {/* Левая часть: Контакты и Карта */}
          <div className="border-b-2 border-[#111111] p-6 sm:p-10 md:border-b-0 md:border-r-2">
            <h2 className="text-3xl font-black uppercase tracking-tighter sm:text-4xl">Контакты</h2>
            <p className="mt-4 text-base font-medium leading-relaxed text-[#111111]/70">
              Если не отвечаю на звонок — значит руки в масле. Перезвоню сам. Или оставь заявку, я наберу.
            </p>

            <div className="mt-8 space-y-5">
              <div>
                <p className="font-mono text-xs font-bold uppercase tracking-widest text-[#111111]/40">Адрес</p>
                <p className="mt-1 text-lg font-bold">ул. Крымская, 65</p>
              </div>
              <div>
                <p className="font-mono text-xs font-bold uppercase tracking-widest text-[#111111]/40">Режим работы</p>
                <p className="mt-1 text-lg font-bold">Пн–Сб · 10:00–20:00</p>
                <p className="text-sm font-medium text-[#111111]/60">Воскресенье — по записи</p>
              </div>
              <div>
                <p className="font-mono text-xs font-bold uppercase tracking-widest text-[#111111]/40">Телефон</p>
                <a href="tel:+79180397964" className="mt-1 block text-2xl font-black text-[#ea580c] hover:underline">
                  +7 918 039 79 64
                </a>
              </div>
            </div>

            {/* Блок с картой */}
            <div className="mt-8 space-y-4">
              <div className="border-2 border-[#111111] bg-[#f0f0f0] p-4 font-mono text-xs font-bold uppercase tracking-wider leading-relaxed">
                <p className="text-[#ea580c] mb-2">Как заехать:</p>
                <p>1. Заезжаешь с улицы Крымская во двор.</p>
                <p>2. Едешь прямо по асфальту до конца.</p>
                <p>3. Гараж с серыми воротами.</p>
              </div>

              <div className="border-2 border-[#111111] bg-[#f0f0f0] p-2">
                <iframe
                  src="https://yandex.ru/map-widget/v1/?ll=38.926523%2C45.062710&z=17&pt=38.926523%2C45.062710%2Cpm2rdm"
                  width="100%"
                  height="200"
                  frameBorder="0"
                  className="grayscale-[30%] contrast-125"
                  allowFullScreen
                ></iframe>
              </div>

              <a
                href="https://yandex.ru/maps/?rtext=~45.062710,38.926523&rtt=auto" 
                target="_blank"
                rel="noopener noreferrer"
                className="flex w-full items-center justify-center gap-2 border-2 border-[#111111] bg-[#ea580c] py-3 font-mono text-sm font-bold uppercase tracking-widest text-white transition-colors hover:bg-[#c2410c]"
              >
                <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                Построить маршрут
              </a>
            </div>
          </div>

          {/* Правая часть: Форма */}
          <div className="p-6 sm:p-10">
            <div className="border-2 border-[#111111] bg-[#f0f0f0] p-6 sm:p-8">
              {sent ? (
                <div className="flex flex-col items-center justify-center py-12 text-center">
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
                <form onSubmit={handleSubmit}>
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
                        className="w-full border-2 border-[#111111] bg-[#e5e5e5] px-3 py-2.5 text-base font-medium outline-none transition-colors focus:border-[#ea580c] focus:bg-white"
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
                        className="w-full border-2 border-[#111111] bg-[#e5e5e5] px-3 py-2.5 text-base font-medium outline-none transition-colors focus:border-[#ea580c] focus:bg-white"
                      />
                    </div>
                    <div>
                      <label className="mb-1 block font-mono text-[10px] font-bold uppercase tracking-widest">Что нужно сделать?</label>
                      <select
                        name="service"
                        value={form.service}
                        onChange={handleChange}
                        className="w-full cursor-pointer border-2 border-[#111111] bg-[#e5e5e5] px-3 py-2.5 text-base font-medium outline-none transition-colors focus:border-[#ea580c] focus:bg-white"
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
                  
                  <p className="mt-4 text-center text-[10px] font-medium text-[#111111]/50">
                    Нажимая кнопку, вы соглашаетесь на обработку персональных данных.
                  </p>
                </form>
              )}
            </div>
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

      {/* ПЛАВАЮЩИЕ КНОПКИ ДЛЯ ТЕЛЕФОНА */}
      <div className="fixed bottom-0 left-0 right-0 z-40 grid grid-cols-2 border-t-2 border-[#111111] bg-[#111111] md:hidden">
        <a
          href="tel:+79180397964"
          className="flex items-center justify-center gap-2 border-r-2 border-[#111111] bg-[#ea580c] py-4 font-mono text-xs font-bold uppercase tracking-widest text-white active:bg-[#c2410c]"
        >
          <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
            <path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
          </svg>
          Позвонить
        </a>
        <a
          href="https://wa.me/79180397964"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center gap-2 bg-[#e5e5e5] py-4 font-mono text-xs font-bold uppercase tracking-widest text-[#111111] active:bg-[#d4d4d4]"
        >
          <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24">
            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
          </svg>
          WhatsApp
        </a>
      </div>

      {/* МОДАЛЬНОЕ ОКНО ДЛЯ ПРОСМОТРА ФОТО */}
      {activeImage && (
        <div 
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/95 p-4 backdrop-blur-sm cursor-zoom-out"
          onClick={() => setActiveImage(null)}
        >
          <button 
            className="absolute right-4 top-4 text-white hover:text-[#ea580c] transition-colors"
            onClick={(e) => {
              e.stopPropagation();
              setActiveImage(null);
            }}
          >
            <svg className="h-10 w-10" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
          
          <img 
            src={activeImage} 
            alt="Просмотр" 
            className="max-h-[90vh] max-w-[90vw] object-contain"
            onClick={(e) => e.stopPropagation()} 
          />
          
          <p className="absolute bottom-6 text-xs font-mono text-white/50 bg-black/50 px-4 py-2 rounded-full">
            Нажмите в любом месте, чтобы закрыть
          </p>
        </div>
      )}

    </main>
  );
}