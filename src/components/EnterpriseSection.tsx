import { LINKTREE_URL } from "@/lib/links";

const areas = [
  {
    title: "Medical Advisory",
    text: "Wissenschaftliche Beratung und Produktentwicklung für Health- & Supplement-Brands.",
    action: { label: "Zusammenarbeit anfragen", href: "#contact" },
  },
  {
    title: "Prävention & Mikronährstoffe",
    text: "Individuelle Gesundheitsstrategien auf Basis von Lebensstil, Biomarkern und Nährstoffen.",
    action: { label: "Termin buchen", href: "#termin" },
  },
  {
    title: "Healthy Habits",
    text: "Mein Newsletter über Healthy Longevity, Naturmedizin und gesunde Gewohnheiten, die ins echte Leben passen.",
    action: { label: "Newsletter ansehen", href: "#newsletter" },
  },
  {
    title: "Speaker & Autorin",
    text: "Vorträge, Workshops und Beiträge rund um Healthy Longevity, Healthy Habits und mehr.",
    action: { label: "Vorträge und Beiträge auf Linktree", href: LINKTREE_URL, external: true },
  },
];

export default function EnterpriseSection() {
  return (
    <section id="enterprise" className="bg-papier px-5 py-20 sm:px-8 lg:py-28">
      <div className="mx-auto max-w-7xl">
        <h2 className="text-4xl lg:text-5xl">Woran ich arbeite</h2>
        <div className="mt-12 grid border-t border-wald md:grid-cols-2">
          {areas.map((area, index) => (
            <article
              key={area.title}
              className={`flex flex-col gap-4 border-b border-border py-10 md:pr-12 ${index % 2 === 1 ? "md:border-l md:pl-12" : ""}`}
            >
              <h3 className="text-3xl">{area.title}</h3>
              <p className="max-w-md text-lg leading-relaxed text-muted-foreground">{area.text}</p>
              <a
                href={area.action.href}
                {...(area.action.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                className="mt-2 self-start font-semibold text-sanddorn-tief underline decoration-sanddorn decoration-2 underline-offset-4 hover:text-wald"
              >
                {area.action.label}
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
