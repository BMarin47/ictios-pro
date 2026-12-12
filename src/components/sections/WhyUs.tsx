import { FEATURES, WHY_US_INTRO } from "@/data/features";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeader } from "@/components/ui/SectionHeader";

export function WhyUs() {
  return (
    <section id="porque-elegirnos" aria-labelledby="porque-title" className="section">
      <div className="page-container">
        <SectionHeader
          eyebrow="Diferenciales estratégicos"
          title="Por qué elegirnos"
          headingId="porque-title"
          lead={WHY_US_INTRO}
        />

        <ul className="mt-12 grid gap-6 md:grid-cols-2">
          {FEATURES.map((feature, i) => {
            const Icon = feature.icon;
            return (
              <Reveal as="li" key={feature.id} delay={(i % 2) * 90} className="card card-hover flex gap-5 p-6 sm:p-8">
                <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-aqua-50 text-aqua-700 ring-1 ring-aqua-100">
                  <Icon className="h-7 w-7" aria-hidden="true" />
                </span>
                <div>
                  <span className="badge">{feature.highlight}</span>
                  <h3 className="mt-3 font-display text-xl font-bold text-brand-900">{feature.title}</h3>
                  <p className="mt-2 leading-relaxed text-muted">{feature.description}</p>
                </div>
              </Reveal>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
