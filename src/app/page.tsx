"use client";

import { useState } from "react";

const WA_LINK = "https://wa.me/yournumber";

const IMG_HERO =
  "https://lh3.googleusercontent.com/aida-public/AB6AXuDIlgT9BS1oayJ8Ly1txaq6Zdf1b8_3wOco9wPRQLxgFjjutQf37Qg-jwSMF9j2aJkjmZ3w3xy4Am86CSRi1PgY5KYoXxyc9RpNJBgkvTdNa9Da9PnbyIHjjYaeFRmvYfxwwH4qShbmYfrkx-Cr80YN9wLs_1TxYDn5LqdeT2ZTl1Wj1fWj1mpPdJ5mKGMcRqoUj3j0yNLeRQtV-SvQ6atV-Z9U_GJ-8nEFaiVjhCVdQ5rrCToDBf6nFTsFROG4-klPEyGh9220b56E";
const IMG_DASHBOARD =
  "https://lh3.googleusercontent.com/aida-public/AB6AXuD2yoNbdpHRWasA1FmMRAhOixiJGp-GlGokl957NHV2GT8aaeuQMVP_jki_rTWopWlULDcGrLnNav54sdFvswo3lnS6OGmndfZOElRArSZ4q-4jh2xq1dBxyCH09mzFOMhI4iDqgSsoBJ6eV7ypNf9KHUZIAoRQ-jQvOD5KSgiuJ9YQeCRrD8kQ0CwG2oYVYrFq-2Er1hEGcdK_qrN5LG7KshM46LhV7huptyAW4PoJO9HDUDG0ObKYfTuk-wKBynK0-0EsZwjVpQdj";
const IMG_MOBILE =
  "https://lh3.googleusercontent.com/aida-public/AB6AXuBLomRfgOMiBzpQ1XNRosDoLRSYUmgin_3KMQH8ebUnpa14fgOeAEykHkA2UkCFE1fgZQ2qqpExazVS9JMXYgCYGByI0OyTnCrrIYCJ8CpO2KZaEVFH5RPtjP5MhygpTDIwMTHWHWCxnwKQpfyRW26EEohjetwfHMtq-995fx1nUx2i_3yClsPfhr4boLiHOpETxm7llspzqnWfDIlXzr2HjqWja7lHjyTGg3SYZwN1KfffpE-HNnZdZlA1Beue2pPxiaczJKK4V7WP";

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
      {/* ── NAVBAR ── */}
      <header className="sticky top-0 z-50 bg-background-light/80 dark:bg-background-dark/80 backdrop-blur-md border-b border-slate-200 dark:border-slate-800">
        <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <span className="material-symbols-outlined text-primary text-3xl">
              directions_car
            </span>
            <span className="text-xl font-bold tracking-tight">
              AutoWeb <span className="text-primary">Argentina</span>
            </span>
          </div>

          {/* Desktop links */}
          <div className="hidden md:flex items-center gap-8">
            <a
              href="#solucion"
              className="text-sm font-medium hover:text-primary transition-colors"
            >
              Solución
            </a>
            <a
              href="#como-funciona"
              className="text-sm font-medium hover:text-primary transition-colors"
            >
              Cómo funciona
            </a>
            <a
              href="#beneficios"
              className="text-sm font-medium hover:text-primary transition-colors"
            >
              Beneficios
            </a>
            <a
              href={WA_LINK}
              className="bg-primary text-white px-5 py-2 rounded-lg text-sm font-bold hover:bg-blue-600 transition-all flex items-center gap-2"
            >
              Contactar{" "}
              <span className="material-symbols-outlined text-sm">chat</span>
            </a>
          </div>

          {/* Mobile burger */}
          <button
            className="md:hidden text-slate-900 dark:text-slate-100"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Menú"
          >
            <span className="material-symbols-outlined">
              {menuOpen ? "close" : "menu"}
            </span>
          </button>
        </nav>

        {/* Mobile menu */}
        {menuOpen && (
          <div className="md:hidden border-t border-slate-200 dark:border-slate-800 bg-background-light dark:bg-background-dark px-4 py-4 flex flex-col gap-4">
            {["#solucion", "#como-funciona", "#beneficios"].map((href) => (
              <a
                key={href}
                href={href}
                className="text-sm font-medium hover:text-primary"
                onClick={() => setMenuOpen(false)}
              >
                {href === "#solucion"
                  ? "Solución"
                  : href === "#como-funciona"
                  ? "Cómo funciona"
                  : "Beneficios"}
              </a>
            ))}
            <a
              href={WA_LINK}
              className="bg-primary text-white px-5 py-2 rounded-lg text-sm font-bold text-center"
            >
              Contactar
            </a>
          </div>
        )}
      </header>

      <main>
        {/* ── HERO ── */}
        <section className="relative overflow-hidden py-16 lg:py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div className="space-y-8">
                {/* Badge */}
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-bold uppercase tracking-wider">
                  <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75" />
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-primary" />
                  </span>
                  Para agencias en toda Argentina
                </div>

                <h1 className="text-4xl lg:text-6xl font-black leading-[1.1] tracking-tight text-slate-900 dark:text-white">
                  La página web de tu agencia de autos, con{" "}
                  <span className="text-primary">catálogo online</span> siempre
                  al día.
                </h1>

                <p className="text-lg text-slate-600 dark:text-slate-400 max-w-lg leading-relaxed">
                  Mostrá todos tus autos en un solo lugar, recibí consultas
                  directas por WhatsApp y dejá de depender solo de Instagram.
                  Potenciá tu concesionaria ahora.
                </p>

                <div className="flex flex-col sm:flex-row gap-4">
                  <a
                    href={WA_LINK}
                    className="inline-flex items-center justify-center px-8 py-4 bg-primary text-white font-bold rounded-xl shadow-lg shadow-primary/25 hover:bg-blue-600 transition-all gap-2 text-lg"
                  >
                    Quiero mi página web
                    <span className="material-symbols-outlined">chat</span>
                  </a>

                  <div className="flex items-center gap-3 px-4 py-2 border border-slate-200 dark:border-slate-800 rounded-xl bg-white dark:bg-slate-900/50">
                    <div className="flex -space-x-2">
                      <div className="w-8 h-8 rounded-full border-2 border-white bg-slate-200" />
                      <div className="w-8 h-8 rounded-full border-2 border-white bg-slate-300" />
                    </div>
                    <span className="text-xs font-medium text-slate-500">
                      +40 agencias ya confían
                    </span>
                  </div>
                </div>
              </div>

              {/* Mockup */}
              <div className="relative">
                <div className="absolute -inset-4 bg-primary/10 blur-3xl rounded-full" />
                <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-2">
                  <div
                    className="aspect-[4/3] w-full bg-slate-100 dark:bg-slate-800 rounded-lg overflow-hidden bg-cover bg-center"
                    style={{ backgroundImage: `url('${IMG_HERO}')` }}
                    role="img"
                    aria-label="Luxury car showcase website on desktop screen"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ── EL PROBLEMA ── */}
        <section className="py-20 bg-white dark:bg-slate-950">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-3xl mx-auto mb-16">
              <h2 className="text-3xl lg:text-4xl font-bold tracking-tight mb-4">
                ¿Te sentís limitado vendiendo solo por redes sociales?
              </h2>
              <p className="text-slate-600 dark:text-slate-400">
                Instagram es una gran herramienta, pero tu negocio necesita una
                base profesional para crecer en serio.
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              {[
                {
                  icon: "block",
                  bg: "bg-red-100 dark:bg-red-900/20 text-red-600",
                  title: "Instagram no es suficiente",
                  desc: "Tus clientes no pueden filtrar por modelo, año o precio. Se pierden entre tantas fotos y scrolleo infinito.",
                },
                {
                  icon: "timer_off",
                  bg: "bg-orange-100 dark:bg-orange-900/20 text-orange-600",
                  title: "Perdés tiempo valioso",
                  desc: '"¿Sigue disponible?", "¿Qué precio tiene?". Respondés las mismas preguntas una y otra vez por DM.',
                },
                {
                  icon: "inventory_2",
                  bg: "bg-slate-200 dark:bg-slate-800 text-slate-600",
                  title: "Tus fotos se pierden",
                  desc: "Las publicaciones quedan viejas rápido. El stock actualizado es casi imposible de encontrar para un cliente nuevo.",
                },
              ].map((item) => (
                <div
                  key={item.title}
                  className="p-8 rounded-2xl bg-background-light dark:bg-slate-900 border border-slate-100 dark:border-slate-800 group hover:border-primary/50 transition-colors"
                >
                  <div
                    className={`w-12 h-12 rounded-xl ${item.bg} flex items-center justify-center mb-6`}
                  >
                    <span className="material-symbols-outlined">
                      {item.icon}
                    </span>
                  </div>
                  <h3 className="text-xl font-bold mb-3">{item.title}</h3>
                  <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── LA SOLUCIÓN ── */}
        <section className="py-24 overflow-hidden" id="solucion">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              {/* Image grid */}
              <div className="order-2 lg:order-1 relative">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-4">
                    <div className="aspect-square bg-white dark:bg-slate-900 rounded-2xl p-4 shadow-sm border border-slate-200 dark:border-slate-800 flex flex-col items-center justify-center text-center">
                      <span className="material-symbols-outlined text-primary text-4xl mb-4">
                        search
                      </span>
                      <h4 className="font-bold">Filtros inteligentes</h4>
                      <p className="text-xs text-slate-500">
                        Búsqueda por marca y año.
                      </p>
                    </div>
                    <div
                      className="aspect-[3/4] bg-slate-200 rounded-2xl overflow-hidden bg-cover bg-center"
                      style={{ backgroundImage: `url('${IMG_DASHBOARD}')` }}
                      role="img"
                      aria-label="Dashboard showing car inventory list"
                    />
                  </div>
                  <div className="space-y-4 pt-8">
                    <div
                      className="aspect-[3/4] bg-slate-200 rounded-2xl overflow-hidden bg-cover bg-center"
                      style={{ backgroundImage: `url('${IMG_MOBILE}')` }}
                      role="img"
                      aria-label="Mobile view of a car dealership website"
                    />
                    <div className="aspect-square bg-primary text-white rounded-2xl p-4 shadow-lg flex flex-col justify-end">
                      <span className="material-symbols-outlined text-4xl mb-4">
                        add_circle
                      </span>
                      <h4 className="font-bold">Panel de Carga</h4>
                      <p className="text-xs opacity-80">
                        Subí un auto en 1 minuto.
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Copy */}
              <div className="order-1 lg:order-2 space-y-8">
                <h2 className="text-3xl lg:text-4xl font-bold leading-tight">
                  Una web propia pensada para{" "}
                  <span className="text-primary italic">vender más</span>
                </h2>
                <p className="text-slate-600 dark:text-slate-400 text-lg">
                  Centralizá tu operación. Gestioná tu stock de forma
                  profesional y dejá que la web trabaje por vos.
                </p>
                <ul className="space-y-4">
                  {[
                    {
                      title: "Página web moderna",
                      desc: "Diseño limpio que genera confianza inmediata.",
                    },
                    {
                      title: "Catálogo online interactivo",
                      desc: "Tus clientes filtran por marca, modelo, precio y año.",
                    },
                    {
                      title: "Panel simple de administración",
                      desc: "Cargá y bajá unidades desde tu celular en segundos.",
                    },
                    {
                      title: "Botón de WhatsApp directo",
                      desc: "Recibí consultas específicas por cada vehículo.",
                    },
                  ].map((f) => (
                    <li key={f.title} className="flex items-start gap-3">
                      <div className="mt-1 w-6 h-6 rounded-full bg-primary/20 text-primary flex items-center justify-center shrink-0">
                        <span className="material-symbols-outlined text-sm font-bold">
                          check
                        </span>
                      </div>
                      <div>
                        <strong className="block text-slate-900 dark:text-white">
                          {f.title}
                        </strong>
                        <span className="text-slate-600 dark:text-slate-400">
                          {f.desc}
                        </span>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* ── CÓMO FUNCIONA ── */}
        <section
          className="py-24 bg-slate-900 text-white"
          id="como-funciona"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-20">
              <h2 className="text-3xl lg:text-4xl font-bold mb-4">
                ¿Cómo empezamos?
              </h2>
              <p className="text-slate-400">
                En menos de lo que pensás, tu agencia está online.
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-12 relative">
              <div className="hidden md:block absolute top-10 left-1/4 right-1/4 h-px border-t border-dashed border-slate-700" />

              {[
                {
                  num: "1",
                  bg: "bg-primary shadow-xl shadow-primary/20",
                  text: "text-white",
                  title: "Creamos tu página",
                  desc: "Diseñamos tu sitio con tu logo, colores y estilo de marca.",
                },
                {
                  num: "2",
                  bg: "bg-white",
                  text: "text-slate-900",
                  title: "Cargás tus autos",
                  desc: "Usás el panel simplificado para subir fotos y detalles de tu stock.",
                },
                {
                  num: "3",
                  bg: "bg-white",
                  text: "text-slate-900",
                  title: "Recibís consultas",
                  desc: "Los clientes te contactan directo a tu WhatsApp desde cada auto.",
                },
              ].map((step) => (
                <div
                  key={step.num}
                  className="relative flex flex-col items-center text-center group"
                >
                  <div
                    className={`w-20 h-20 rounded-full ${step.bg} ${step.text} flex items-center justify-center text-3xl font-black mb-6 shadow-xl group-hover:scale-110 transition-transform`}
                  >
                    {step.num}
                  </div>
                  <h3 className="text-xl font-bold mb-3">{step.title}</h3>
                  <p className="text-slate-400 leading-relaxed">{step.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── QUÉ INCLUYE ── */}
        <section className="py-24 bg-white dark:bg-slate-950">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="bg-background-light dark:bg-slate-900 rounded-3xl p-8 lg:p-12 border border-slate-100 dark:border-slate-800">
              <h2 className="text-3xl font-bold mb-10 text-center">
                Todo lo que tu agencia necesita
              </h2>
              <div className="grid sm:grid-cols-2 gap-6">
                {[
                  { icon: "language", label: "Página web propia (.com.ar)" },
                  { icon: "grid_view", label: "Catálogo dinámico" },
                  { icon: "smartphone", label: "Panel de administración" },
                  { icon: "support_agent", label: "Soporte técnico 24/7" },
                  { icon: "bolt", label: "Hosting de alta velocidad" },
                  { icon: "lock", label: "Certificado SSL (Seguro)" },
                ].map((item) => (
                  <div
                    key={item.label}
                    className="flex items-center gap-4 p-4 bg-white dark:bg-slate-800 rounded-xl"
                  >
                    <span className="material-symbols-outlined text-primary">
                      {item.icon}
                    </span>
                    <span className="font-medium">{item.label}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ── BENEFICIOS ── */}
        <section className="py-24" id="beneficios">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid md:grid-cols-3 gap-8">
              {[
                {
                  icon: "schedule",
                  bg: "bg-blue-100 dark:bg-blue-900/30 text-primary",
                  title: "Ahorro de tiempo",
                  desc: "Automatizá las respuestas básicas. Tu web ya dice el precio, el año y el kilometraje.",
                },
                {
                  icon: "verified",
                  bg: "bg-green-100 dark:bg-green-900/30 text-green-600",
                  title: "Más confianza",
                  desc: "Una empresa con web propia transmite seriedad y profesionalismo frente a la competencia.",
                },
                {
                  icon: "search_insights",
                  bg: "bg-purple-100 dark:bg-purple-900/30 text-purple-600",
                  title: "Mejor posición",
                  desc: "Aparecé en Google cuando alguien busque un auto específico en tu ciudad o zona.",
                },
              ].map((b) => (
                <div key={b.title} className="text-center p-8">
                  <div
                    className={`w-16 h-16 ${b.bg} rounded-2xl flex items-center justify-center mx-auto mb-6`}
                  >
                    <span className="material-symbols-outlined text-3xl">
                      {b.icon}
                    </span>
                  </div>
                  <h3 className="text-xl font-bold mb-4">{b.title}</h3>
                  <p className="text-slate-600 dark:text-slate-400">{b.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── PARA QUIÉN ES ── */}
        <section className="py-20 bg-slate-100 dark:bg-slate-900/50">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-2xl font-bold mb-8">¿Es esto para vos?</h2>
            <div className="grid gap-4">
              {[
                "Agencias de usados que necesitan organizar su inventario.",
                "Concesionarias de 0km que buscan una imagen más moderna.",
                "Vendedores que quieren profesionalizar su atención por WhatsApp.",
              ].map((text) => (
                <div
                  key={text}
                  className="flex items-center gap-4 bg-white dark:bg-slate-800 p-5 rounded-2xl text-left border border-slate-200 dark:border-slate-700"
                >
                  <span className="material-symbols-outlined text-primary">
                    check_circle
                  </span>
                  <p className="font-medium">{text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── CTA FINAL ── */}
        <section className="py-24 relative overflow-hidden">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative">
            <div className="bg-primary rounded-[2.5rem] p-12 lg:p-20 text-center text-white relative overflow-hidden shadow-2xl shadow-primary/40">
              <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -mr-32 -mt-32" />
              <div className="absolute bottom-0 left-0 w-64 h-64 bg-black/10 rounded-full -ml-32 -mb-32" />
              <h2 className="text-4xl lg:text-5xl font-black mb-6 relative">
                Llevá tu agencia al siguiente nivel hoy mismo
              </h2>
              <p className="text-xl opacity-90 mb-10 max-w-2xl mx-auto relative">
                No pierdas más ventas por no tener un catálogo profesional.
                Empezamos ahora y en pocos días tu web está lista.
              </p>
              <div className="flex flex-col sm:flex-row justify-center gap-4 relative">
                <a
                  href={WA_LINK}
                  className="inline-flex items-center justify-center px-10 py-5 bg-white text-primary font-black rounded-2xl hover:bg-slate-100 transition-all gap-3 text-xl"
                >
                  <span className="material-symbols-outlined">chat</span>
                  Consultar por WhatsApp
                </a>
              </div>
              <p className="mt-8 text-sm opacity-75">
                Sin contratos largos. Sin complicaciones.
              </p>
            </div>
          </div>
        </section>
      </main>

      {/* ── FOOTER ── */}
      <footer className="py-12 border-t border-slate-200 dark:border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex items-center gap-2">
            <span className="material-symbols-outlined text-primary text-2xl">
              directions_car
            </span>
            <span className="text-lg font-bold">AutoWeb Argentina</span>
          </div>
          <div className="text-slate-500 text-sm">
            © 2024 Todos los derechos reservados. Diseñado para potenciar el
            mercado automotor argentino.
          </div>
          <div className="flex gap-6">
            <a
              href={WA_LINK}
              className="text-slate-600 dark:text-slate-400 hover:text-primary flex items-center gap-2 font-medium"
            >
              <span className="material-symbols-outlined text-lg">chat</span>
              WhatsApp Directo
            </a>
          </div>
        </div>
      </footer>
    </>
  );
}
