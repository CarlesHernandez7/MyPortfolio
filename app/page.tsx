const heroStats = [
  { label: "Experiencia", value: "6+ años" },
  { label: "Productos lanzados", value: "18" },
  { label: "Usuarios impactados", value: "2.3M" },
];

const focusAreas = [
  {
    title: "Arquitectura orientada a impacto",
    description:
      "Conecto decisiones técnicas con métricas de negocio para entregar producto que sorprende sin perder estabilidad.",
    tags: ["Edge First", "DX obsesiva", "Observabilidad viva"],
  },
  {
    title: "Experiencias inmersivas",
    description:
      "Historias visuales, microinteracciones y contenido audiovisual para que cada sección sea recordable.",
    tags: ["Story-driven UI", "Motion design", "Sistemas escalables"],
  },
];

const skills = [
  {
    category: "Frontend",
    tools: ["Next.js 15", "React 19", "Tailwind", "Framer Motion", "Storybook"],
  },
  {
    category: "Backend & Data",
    tools: ["Edge Functions", "NestJS", "PostgreSQL", "Prisma", "Supabase"],
  },
  {
    category: "Experimentos",
    tools: ["A/B Testing", "Feature Flags", "Growth loops", "Product strategy"],
  },
];

const timeline = [
  {
    title: "Senior Product Engineer",
    org: "Nebula Labs · Remoto",
    period: "2023 — Actualidad",
    description:
      "Lidero la plataforma de dashboards inteligentes para retail. Reescribí el stack a Next 15 y server actions, bajando el TTFB un 47%.",
  },
  {
    title: "Lead Frontend",
    org: "Aurora Digital Studio · Madrid",
    period: "2021 — 2023",
    description:
      "Construí un sistema de diseño 3D-first para experiencias culturales con WebGL y cámaras volumétricas.",
  },
  {
    title: "Product Engineer",
    org: "Singularity Fit · CDMX",
    period: "2019 — 2021",
    description:
      "Me enfoqué en growth loops y conversiones móviles, elevando el ARPU un 32% con pruebas multivariantes.",
  },
  {
    title: "Ingeniería Informática",
    org: "Universidad Politécnica de Madrid",
    period: "2014 — 2019",
    description:
      "Especialización en interacción humano-computadora y visualización de datos a gran escala.",
  },
];

const certifications = [
  {
    name: "Google UX Design Professional",
    issuer: "Google / Coursera",
    year: "2024",
  },
  {
    name: "Architecting on AWS",
    issuer: "Amazon Web Services",
    year: "2023",
  },
  {
    name: "Next.js Advanced Performance",
    issuer: "Vercel",
    year: "2022",
  },
];

const projectPlaceholders = [
  {
    codename: "Atlas",
    description:
      "Visualizador de datos urbanos en tiempo real pensado para ciudades inteligentes. Espacio listo para screenshots, aprendizajes y métricas clave.",
  },
  {
    codename: "Lumen",
    description:
      "Un laboratorio audiovisual que mezcla WebGL y audio reactivo. Aquí vivirán videos, enlaces al repo y un breakdown técnico.",
  },
  {
    codename: "Kairo",
    description:
      "Asistente de productividad con IA y rituales diarios. Añade cards de insights, flujo de onboarding y acceso al demo.",
  },
];

export default function Home() {
  return (
    <div className="min-h-screen bg-[#05050a] text-zinc-50">
      <main className="mx-auto flex max-w-6xl flex-col gap-16 px-6 py-16 pb-28 lg:px-12">
        <section className="relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-slate-900/80 via-slate-900/30 to-black p-10 shadow-[0_20px_120px_rgba(15,23,42,0.6)]">
          <div
            className="pointer-events-none absolute -right-20 -top-10 h-64 w-64 rounded-full bg-sky-500/40 blur-3xl"
            aria-hidden
          />
          <div
            className="pointer-events-none absolute bottom-0 left-0 h-48 w-48 rounded-full bg-violet-500/30 blur-3xl"
            aria-hidden
          />
          <div className="relative flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl space-y-6">
              <p className="text-sm uppercase tracking-[0.4em] text-zinc-400">
                Carlos Leiva · Product Engineer
              </p>
              <h1 className="text-4xl font-semibold leading-tight text-white sm:text-5xl">
                Diseño experiencias digitales que se sienten hechas a mano y
                escalan como un producto SaaS.
              </h1>
              <p className="text-lg text-zinc-300">
                Actualmente imaginando interfaces para personas que trabajan con
                datos complejos. Mezclo arquitectura moderna de Next.js con
                narrativas visuales para lanzar productos que cuentan historias
                desde el primer scroll.
              </p>
              <div className="flex flex-wrap gap-4">
                <button className="rounded-full border border-white/30 bg-white/10 px-6 py-3 text-sm font-semibold uppercase tracking-wide text-white transition hover:border-white hover:bg-white/20">
                  Descargar CV Express
                </button>
                <button className="rounded-full bg-white px-6 py-3 text-sm font-semibold uppercase tracking-wide text-gray-900 transition hover:bg-zinc-200">
                  Escríbeme una idea
                </button>
              </div>
            </div>
            <div className="grid w-full max-w-md grid-cols-3 gap-4 rounded-2xl border border-white/10 bg-black/40 p-4 text-center text-sm text-zinc-300">
              {heroStats.map((stat) => (
                <div key={stat.label} className="space-y-1">
                  <p className="text-xs uppercase tracking-[0.3em] text-zinc-500">
                    {stat.label}
                  </p>
                  <p className="text-2xl font-semibold text-white">
                    {stat.value}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="grid gap-8 lg:grid-cols-5">
          <div className="space-y-6 rounded-3xl border border-white/10 bg-white/[0.03] p-8 lg:col-span-3">
            <p className="text-sm uppercase tracking-[0.4em] text-zinc-500">
              Manifesto
            </p>
            <h2 className="text-3xl font-semibold text-white">
              Escribo código con dirección creativa.
            </h2>
            <p className="text-base text-zinc-300">
              Cada proyecto empieza con una pregunta:{" "}
              <span className="text-white">
                ¿qué historia queremos que viva la persona usuaria?
              </span>{" "}
              Desde ahí diseño sistemas que balancean performance, accesibilidad
              y sorpresa. Me apasiona construir con equipos que disfrutan el
              detalle, prototipan rápido y miden cada release.
            </p>
            <div className="flex flex-wrap gap-4 text-sm text-zinc-400">
              <span className="rounded-full border border-white/10 px-4 py-2">
                Basado en Madrid · Remoto
              </span>
              <span className="rounded-full border border-white/10 px-4 py-2">
                Colaboraciones: Latam + EU
              </span>
            </div>
          </div>
          <div className="space-y-6 rounded-3xl border border-white/10 bg-gradient-to-br from-fuchsia-500/10 via-purple-500/5 to-transparent p-8 lg:col-span-2">
            <p className="text-sm uppercase tracking-[0.4em] text-zinc-500">
              Focus 2025
            </p>
            {focusAreas.map((focus) => (
              <article
                key={focus.title}
                className="rounded-2xl border border-white/10 bg-black/30 p-5"
              >
                <h3 className="text-lg font-semibold text-white">
                  {focus.title}
                </h3>
                <p className="mt-2 text-sm text-zinc-300">{focus.description}</p>
                <div className="mt-4 flex flex-wrap gap-2 text-xs uppercase tracking-[0.3em] text-zinc-400">
                  {focus.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-white/10 px-3 py-1"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="rounded-3xl border border-white/10 bg-white/[0.02] p-8">
          <div className="flex flex-col gap-3 pb-8">
            <p className="text-sm uppercase tracking-[0.4em] text-zinc-500">
              Skills & herramientas
            </p>
            <h2 className="text-3xl font-semibold text-white">
              Mezcla de ingeniería + dirección creativa.
            </h2>
            <p className="text-base text-zinc-300">
              Stack perfecto para construir experiencias ricas, medirlas y
              escalar.
            </p>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {skills.map((skill) => (
              <div
                key={skill.category}
                className="rounded-2xl border border-white/10 bg-black/30 p-6"
              >
                <p className="text-xs uppercase tracking-[0.4em] text-zinc-500">
                  {skill.category}
                </p>
                <ul className="mt-4 space-y-2 text-sm text-zinc-300">
                  {skill.tools.map((tool) => (
                    <li
                      key={tool}
                      className="flex items-center justify-between text-base text-white"
                    >
                      <span>{tool}</span>
                      <span className="text-xs uppercase tracking-[0.3em] text-zinc-500">
                        ★
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <section className="grid gap-8 lg:grid-cols-5">
          <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-8 lg:col-span-3">
            <p className="text-sm uppercase tracking-[0.4em] text-zinc-500">
              Experiencia & estudios
            </p>
            <h2 className="text-3xl font-semibold text-white">
              Mapas que me trajeron hasta aquí
            </h2>
            <ol className="mt-8 space-y-6">
              {timeline.map((item) => (
                <li
                  key={`${item.title}-${item.period}`}
                  className="rounded-2xl border border-white/10 bg-black/30 p-5"
                >
                  <div className="flex flex-wrap items-baseline justify-between gap-3">
                    <h3 className="text-xl font-semibold text-white">
                      {item.title}
                    </h3>
                    <span className="text-xs uppercase tracking-[0.4em] text-zinc-500">
                      {item.period}
                    </span>
                  </div>
                  <p className="text-sm text-zinc-400">{item.org}</p>
                  <p className="mt-3 text-base text-zinc-300">
                    {item.description}
                  </p>
                </li>
              ))}
            </ol>
          </div>
          <div className="space-y-6 rounded-3xl border border-white/10 bg-white/[0.02] p-8 lg:col-span-2">
            <div>
              <p className="text-sm uppercase tracking-[0.4em] text-zinc-500">
                Certificaciones
              </p>
              <h3 className="text-2xl font-semibold text-white">
                Aprendizaje continuo
              </h3>
            </div>
            <ul className="space-y-4">
              {certifications.map((cert) => (
                <li
                  key={cert.name}
                  className="rounded-2xl border border-white/10 bg-black/30 p-5"
                >
                  <div className="flex items-center justify-between">
                    <p className="text-lg font-semibold text-white">
                      {cert.name}
                    </p>
                    <span className="text-xs uppercase tracking-[0.4em] text-zinc-500">
                      {cert.year}
                    </span>
                  </div>
                  <p className="text-sm text-zinc-400">{cert.issuer}</p>
                </li>
              ))}
            </ul>
            <div className="rounded-2xl border border-dashed border-white/20 bg-gradient-to-br from-emerald-500/10 to-teal-500/10 p-5 text-sm text-zinc-200">
              Próximo reto:{" "}
              <span className="font-semibold text-white">
                Vercel Enterprise Partner
              </span>{" "}
              · preparando la certificación para Q2.
            </div>
          </div>
        </section>

        <section className="rounded-3xl border border-dashed border-white/20 bg-black/50 p-8">
          <div className="flex flex-col gap-3 pb-8">
            <p className="text-sm uppercase tracking-[0.4em] text-zinc-500">
              Proyectos personales
            </p>
            <h2 className="text-3xl font-semibold text-white">
              Espacio reservado para mis obsesiones actuales
            </h2>
            <p className="text-base text-zinc-300">
              Dejo las tarjetas preparadas para documentar cada proyecto con
              métricas, aprendizajes y enlaces. Solo necesitas reemplazar el
              texto y añadir assets.
            </p>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {projectPlaceholders.map((project) => (
              <article
                key={project.codename}
                className="group relative overflow-hidden rounded-2xl border border-white/10 bg-white/[0.02] p-6"
              >
                <div className="absolute inset-0 bg-gradient-to-b from-white/5 to-transparent opacity-0 transition group-hover:opacity-100" />
                <div className="relative space-y-4">
                  <p className="text-xs uppercase tracking-[0.4em] text-zinc-500">
                    Codename
                  </p>
                  <h3 className="text-2xl font-semibold text-white">
                    {project.codename}
                  </h3>
                  <p className="text-sm text-zinc-300">
                    {project.description}
                  </p>
                  <div className="rounded-xl border border-dashed border-white/20 bg-black/40 p-4 text-xs uppercase tracking-[0.3em] text-zinc-500">
                    Añade: captura · contexto · link
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
