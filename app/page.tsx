const benefits = [
  { number: "01", title: "Estrategia simple", text: "Convierte ideas dispersas en un plan digital con pasos claros y medibles." },
  { number: "02", title: "Acompañamiento cercano", text: "Trabaja con un equipo pequeño que entiende los retos de vender en Latinoamérica." },
  { number: "03", title: "Avance visible", text: "Define prioridades, métricas y entregables antes de invertir en herramientas." },
]

const plans = [
  { name: "Diagnóstico", price: "$2,400", detail: "MXN · sesión de 90 minutos", features: ["Revisión de presencia digital", "Mapa de oportunidades", "Plan de próximos pasos"] },
  { name: "Plan de crecimiento", price: "$6,900", detail: "MXN · proyecto de 4 semanas", features: ["Estrategia para tu negocio", "Calendario de acciones", "Dos sesiones de seguimiento"], featured: true },
  { name: "Acompañamiento", price: "$12,900", detail: "MXN · ciclo de 8 semanas", features: ["Implementación guiada", "Revisión de resultados", "Soporte semanal"] },
]

const questions = [
  ["¿Para quién es este servicio?", "Para pequeños negocios que quieren ordenar sus canales digitales y tomar decisiones con objetivos claros."],
  ["¿Necesito tener una tienda en línea?", "No. El trabajo comienza por entender tu negocio; las herramientas se recomiendan según tus necesidades."],
  ["¿Los precios son una cotización real?", "No. Son tarifas de muestra para esta demo y no representan una oferta comercial."],
]

const contact = "https://wa.me/523336265402?text=Quiero%20conocer%20los%20servicios%20de%20BuboLabs"

export default function Home() {
  return (
    <main className="min-h-screen bg-[#f7f8fc] text-[#182334]">
      <header className="mx-auto flex max-w-7xl items-center justify-between gap-5 px-5 py-5">
        <a href="#inicio" className="flex items-center gap-3 text-lg font-bold no-underline">
          <span className="grid size-10 place-items-center rounded-xl bg-[#264f46] text-white">NC</span>
          Estudio Nube Clara
        </a>
        <nav className="hidden gap-7 text-sm md:flex" aria-label="Navegación principal">
          <a className="text-inherit no-underline hover:text-[#287665]" href="#beneficios">Enfoque</a>
          <a className="text-inherit no-underline hover:text-[#287665]" href="#planes">Servicios</a>
          <a className="text-inherit no-underline hover:text-[#287665]" href="#preguntas">Preguntas</a>
        </nav>
        <a className="rounded-full bg-[#264f46] px-5 py-3 text-sm font-semibold text-white no-underline" href={contact}>Hablemos</a>
      </header>

      <section id="inicio" className="mx-auto grid max-w-7xl gap-12 px-5 py-16 md:grid-cols-[1.05fr_.95fr] md:items-center md:py-24">
        <div>
          <p className="text-sm font-bold uppercase tracking-[.18em] text-[#287665]">CONSULTORÍA DIGITAL · PARA NEGOCIOS REALES</p>
          <h1 className="mt-5 max-w-3xl text-5xl leading-[1.05] font-bold tracking-tight sm:text-6xl">Haz espacio para tu siguiente etapa.</h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-600">Una estrategia digital clara para que tu negocio conecte mejor con sus clientes, sin perderse entre herramientas y tendencias.</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#planes" className="rounded-full bg-[#264f46] px-6 py-3 font-semibold text-white no-underline">Explorar servicios <span aria-hidden="true">→</span></a>
            <a href="#beneficios" className="rounded-full border border-slate-300 px-6 py-3 font-semibold text-inherit no-underline">Conocer el enfoque</a>
          </div>
          <p className="mt-5 text-xs text-slate-500">Estudio ficticio · Concepto de landing adaptada por BuboLabs</p>
        </div>
        <div className="relative min-h-72 overflow-hidden rounded-[2rem] bg-gradient-to-br from-[#dceee7] via-[#b8d7ca] to-[#e9e9d8] p-8 sm:min-h-96">
          <img src="/images/landing.webp" alt="Equipo de un pequeño negocio trabajando con una laptop" width={1200} height={800} loading="eager" className="absolute inset-0 h-full w-full object-cover" />
          <div className="absolute top-8 right-8 rounded-full bg-white/80 px-4 py-2 text-sm font-semibold text-[#264f46]">Claridad, antes que ruido</div>
          <div className="absolute bottom-8 left-8 right-8 rounded-2xl bg-white/90 p-6 shadow-lg">
            <p className="text-sm font-semibold text-[#287665]">RUTA DE CRECIMIENTO</p>
            <div className="mt-5 grid grid-cols-3 gap-3 text-center text-xs font-medium">
              <span className="rounded-xl bg-[#e5f0eb] p-4">Entender</span><span className="rounded-xl bg-[#d5e8df] p-4">Priorizar</span><span className="rounded-xl bg-[#c4ddcf] p-4">Avanzar</span>
            </div>
          </div>
          <div className="absolute top-1/3 left-1/2 size-28 -translate-x-1/2 rounded-full border-[18px] border-white/50" aria-hidden="true" />
        </div>
      </section>

      <section id="beneficios" className="bg-white px-5 py-20">
        <div className="mx-auto max-w-7xl">
          <p className="text-sm font-bold uppercase tracking-[.18em] text-[#287665]">MENOS COMPLEJIDAD, MÁS DIRECCIÓN</p>
          <h2 className="mt-3 max-w-2xl text-3xl font-bold tracking-tight sm:text-4xl">Una buena estrategia empieza por escuchar.</h2>
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {benefits.map((benefit) => <article key={benefit.number} className="rounded-2xl border border-slate-200 bg-[#fafbfc] p-7"><span className="text-sm font-bold text-[#287665]">{benefit.number}</span><h3 className="mt-5 text-xl font-bold">{benefit.title}</h3><p className="mt-3 leading-7 text-slate-600">{benefit.text}</p></article>)}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-20">
        <div className="grid gap-8 rounded-[2rem] bg-[#264f46] p-8 text-white md:grid-cols-[.8fr_1.2fr] md:p-12">
          <div><p className="text-sm font-bold uppercase tracking-[.18em] text-[#b8ddca]">LO QUE NOS MUEVE</p><h2 className="mt-3 text-3xl font-bold">Tecnología útil, decisiones humanas.</h2></div>
          <p className="text-lg leading-8 text-white/85">Combinamos análisis, diseño y acompañamiento para que cada inversión digital tenga un propósito entendible y un impacto que puedas observar.</p>
        </div>
      </section>

      <section id="planes" className="bg-[#eef2f4] px-5 py-20">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto max-w-2xl text-center"><p className="text-sm font-bold uppercase tracking-[.18em] text-[#287665]">SERVICIOS DE MUESTRA</p><h2 className="mt-3 text-3xl font-bold sm:text-4xl">Elige el apoyo que necesitas.</h2><p className="mt-4 text-slate-600">Precios ficticios de referencia en pesos mexicanos.</p></div>
          <div className="mt-10 grid items-stretch gap-5 lg:grid-cols-3">
            {plans.map((plan) => <article key={plan.name} className={`rounded-2xl border p-7 ${plan.featured ? "border-[#264f46] bg-[#264f46] text-white shadow-xl" : "border-slate-200 bg-white"}`}><p className={`font-semibold ${plan.featured ? "text-[#b8ddca]" : "text-[#287665]"}`}>{plan.name}</p><p className="mt-5 text-4xl font-bold">{plan.price}</p><p className={`mt-1 text-sm ${plan.featured ? "text-white/70" : "text-slate-500"}`}>{plan.detail}</p><ul className={`mt-7 space-y-3 text-sm ${plan.featured ? "text-white/85" : "text-slate-600"}`}>{plan.features.map((feature) => <li key={feature}>✓ {feature}</li>)}</ul><a href={contact} className={`mt-8 inline-flex rounded-full px-5 py-3 font-semibold no-underline ${plan.featured ? "bg-white text-[#264f46]" : "bg-[#264f46] text-white"}`}>Consultar servicio <span className="ml-2">↗</span></a></article>)}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-20">
        <div className="mx-auto max-w-3xl rounded-3xl border border-slate-200 bg-white p-8 text-center sm:p-12">
          <p className="text-sm font-bold uppercase tracking-[.18em] text-[#287665]">TESTIMONIO DE EJEMPLO · FICTICIO</p>
          <blockquote className="mt-5 text-2xl leading-relaxed font-medium sm:text-3xl">“Ahora sabemos cuál es el siguiente paso y por qué vale la pena darlo.”</blockquote>
          <p className="mt-5 text-sm text-slate-500">Cliente ficticio · Reseña ilustrativa para esta demo</p>
        </div>
      </section>

      <section id="preguntas" className="bg-white px-5 py-20">
        <div className="mx-auto grid max-w-7xl gap-10 md:grid-cols-[.7fr_1.3fr]"><div><p className="text-sm font-bold uppercase tracking-[.18em] text-[#287665]">PREGUNTAS FRECUENTES</p><h2 className="mt-3 text-3xl font-bold">Antes de empezar.</h2></div><div className="divide-y divide-slate-200">{questions.map(([question, answer]) => <details key={question} className="py-5"><summary className="cursor-pointer font-semibold">{question}</summary><p className="mt-3 leading-7 text-slate-600">{answer}</p></details>)}</div></div>
      </section>

      <footer className="bg-[#182334] px-5 py-10 text-center text-white">
        <p className="font-semibold">Estudio Nube Clara · Negocio ficticio · Concepto de portafolio BuboLabs</p>
        <p className="mt-2 text-sm text-white/70">Desarrollo de landing desde $99 USD · <a className="text-white underline" href={contact}>WhatsApp BuboLabs</a> · <a className="text-white underline" href="https://instagram.com/bubolabs.dev">@bubolabs.dev</a></p>
      </footer>
    </main>
  )
}
