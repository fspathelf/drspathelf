const projects = [
  { name: "TISSO", text: "Zyklus Balance Journey und digitaler Zyklus-Coach, genutzt von über 1.000 Frauen." },
  { name: "Dr. Grandel / MyBase", text: "Medical Advisory." },
  { name: "Zyklus-Shake", text: "Medical Advisory für eine Protein-Rezeptur für Frauen." },
  { name: "Fastenretreat im Eichsfeld", text: "Heilfasten nach Buchinger." },
  { name: "111-Tage-Challenge", text: "Gesunde Winterroutinen vom 11. November 2026 bis zum 1. März 2027." },
  { name: "Healthy Habits Community", text: "Austausch und Motivation in der WhatsApp-Community des Newsletters." },
];

export default function ReferencesSection() {
  return (
    <section id="references" className="px-5 py-20 sm:px-8 lg:py-28">
      <div className="mx-auto max-w-7xl">
        <h2 className="max-w-3xl text-4xl leading-tight lg:text-5xl">Ausgewählte Projekte und Zusammenarbeit</h2>
        <dl className="mt-12 border-t border-wald">
          {projects.map((project) => (
            <div
              key={project.name}
              className="grid gap-2 border-b border-border py-7 md:grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)] md:gap-12"
            >
              <dt className="font-serif text-2xl lg:text-3xl">{project.name}</dt>
              <dd className="text-lg leading-relaxed text-muted-foreground md:pt-1">{project.text}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
