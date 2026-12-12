import { INTERDISCIPLINARY_ROLES, TEAM_MEMBERS } from "@/data/team";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeader } from "@/components/ui/SectionHeader";

function initials(name: string) {
  return name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0])
    .join("")
    .toUpperCase();
}

export function Team() {
  return (
    <section id="equipo" aria-labelledby="equipo-title" className="section">
      <div className="page-container">
        <SectionHeader eyebrow="Quiénes somos" title="Equipo de trabajo" headingId="equipo-title" />

        <ul className="mt-12 grid gap-6 md:grid-cols-3">
          {TEAM_MEMBERS.map((member, i) => (
            <Reveal as="li" key={member.name} delay={i * 90} className="card flex flex-col p-6 sm:p-7">
              {/* TODO(Ictios): reemplazar las iniciales por fotografías del equipo cuando estén disponibles. */}
              <span
                aria-hidden="true"
                className="flex h-16 w-16 items-center justify-center rounded-full bg-brand-800 font-display text-xl font-bold text-white"
              >
                {initials(member.name)}
              </span>
              <h3 className="mt-5 font-display text-xl font-bold text-brand-900">{member.name}</h3>
              <p className="mt-1 text-sm font-semibold uppercase tracking-wide text-aqua-700">{member.role}</p>
              <p className="mt-3 leading-relaxed text-muted">{member.description}</p>
            </Reveal>
          ))}
        </ul>

        <Reveal className="card mt-6 p-6 sm:p-8">
          <h3 className="font-display text-xl font-bold text-brand-900">Equipo interdisciplinario</h3>
          <ul className="mt-5 flex flex-wrap gap-2.5">
            {INTERDISCIPLINARY_ROLES.map((role) => (
              <li
                key={role}
                className="rounded-full border border-line bg-canvas px-4 py-2 text-[0.9375rem] font-medium text-brand-800"
              >
                {role}
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
