import { cn } from "@/lib/utils";
import { Reveal } from "@/components/ui/Reveal";

interface SectionHeaderProps {
  eyebrow: string;
  title: string;
  lead?: string;
  align?: "left" | "center";
  headingId?: string;
  /** nivel de encabezado; h1 sólo en páginas internas sin otro h1 */
  as?: "h1" | "h2";
  className?: string;
}

export function SectionHeader({
  eyebrow,
  title,
  lead,
  align = "left",
  headingId,
  as: Heading = "h2",
  className,
}: SectionHeaderProps) {
  return (
    <Reveal
      className={cn(
        "max-w-3xl",
        align === "center" && "mx-auto text-center",
        className,
      )}
    >
      <p className={cn("eyebrow", align === "center" && "justify-center")}>{eyebrow}</p>
      <Heading id={headingId} className="section-title mt-3">
        {title}
      </Heading>
      {lead && <p className="section-lead mt-4">{lead}</p>}
    </Reveal>
  );
}
