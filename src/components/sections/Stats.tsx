import { STATS } from "@/data/stats";
import { Counter } from "@/components/ui/Counter";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeader } from "@/components/ui/SectionHeader";

export function Stats() {
  return (
    <section
      id="nuestros-numeros"
      aria-labelledby="numeros-title"
      className="section on-dark bg-brand-900 text-white"
    >
      <div className="page-container">
        <SectionHeader
          eyebrow="Solvencia técnica comprobable"
          title="Nuestros números"
          headingId="numeros-title"
          lead="Métricas que respaldan más de dos décadas de rigor científico e idoneidad en las principales cuencas hidroeléctricas e industriales de Argentina."
        />

        <ul className="mt-12 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-5">
          {STATS.map((stat, i) => (
            <Reveal as="li" key={stat.id} delay={i * 80} className="border-t-2 border-aqua-400/60 pt-5">
              <p className="font-display text-5xl font-extrabold tracking-tight text-white">
                <Counter value={stat.value} prefix={stat.prefix} suffix={stat.suffix} />
              </p>
              <p className="mt-2 text-base font-semibold text-aqua-300">{stat.label}</p>
              <p className="mt-2 text-[0.9375rem] leading-relaxed text-brand-100">{stat.description}</p>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
