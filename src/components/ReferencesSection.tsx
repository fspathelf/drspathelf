// PLATZHALTER – durch echte Referenzen ersetzen
const references = [
  {
    company: "Vitara Nutrition", wordmark: "VITARA", descriptor: "NUTRITION", industry: "Direct-to-Consumer-Marke für Mikronährstoffe",
    situation: "Eine neue Vitamin-D/K2-Linie sollte individuelle Bedürfnisse gezielt berücksichtigen.",
    approach: "Neuentwicklung einer personalisierten Vitamin-D/K2-Linie auf Biomarker-Basis.",
    metrics: [{ value: "+34 %", label: "Wiederkaufsrate" }, { value: "12 Wochen", label: "bis Markteinführung" }, { value: "4,6/5", label: "Kundenbewertung" }],
  },
  {
    company: "Nordkraft Labs", wordmark: "NORDKRAFT", descriptor: "LABS", industry: "Hersteller von Sportnahrung",
    situation: "Acht bestehende Produkte benötigten eine fundierte Rezepturprüfung und konsistente Claim-Dokumentation.",
    approach: "Wissenschaftliche Überarbeitung der Rezeptur und Claim-Dokumentation für 8 Produkte.",
    metrics: [{ value: "8 Produkte", label: "rechtssicher gelabelt" }, { value: "−22 %", label: "Retourenquote" }, { value: "2", label: "Studien-Dossiers" }],
  },
  {
    company: "Aurelia Health", wordmark: "AURELIA", descriptor: "HEALTH", industry: "Gesundheits-Startup · Beirat",
    situation: "Das Startup wollte wissenschaftliche Expertise verankern und seine Gesundheitsaufklärung ausbauen.",
    approach: "Aufbau eines wissenschaftlichen Beirats und eines Aufklärungsprogramms.",
    metrics: [{ value: "+41 %", label: "Newsletter-Öffnungsrate" }, { value: "18.000", label: "neue Abonnenten in 6 Monaten" }, { value: "3", label: "Fachkooperationen" }],
  },
];

export default function ReferencesSection() {
  return (
    <section id="references" className="py-20 lg:py-28 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="font-serif text-3xl lg:text-4xl font-medium mb-5">Referenzen</h2>
          <span className="inline-flex rounded-full border border-border bg-muted px-3 py-1 text-xs font-sans text-muted-foreground">Beispielinhalt</span>
          <p className="font-sans text-sm text-muted-foreground mt-3">Fiktive Unternehmen und Kennzahlen – keine tatsächlichen Projektergebnisse.</p>
        </div>
        <div className="grid md:grid-cols-3 gap-8">
          {references.map((reference) => (
            <article key={reference.company} className="rounded-lg border border-border overflow-hidden flex flex-col">
              <div className="bg-cream-dark/40 h-36 flex items-center justify-center px-6">
                <svg viewBox="0 0 300 100" role="img" aria-label={`${reference.company} – fiktive Wortmarke`} className="w-full max-w-64 h-24 text-muted-foreground" fill="currentColor">
                  <text x="150" y="46" textAnchor="middle" fontFamily="Georgia, serif" fontSize="30">{reference.wordmark}</text>
                  <path d="M120 60h60" stroke="currentColor" strokeWidth="1" />
                  <text x="150" y="83" textAnchor="middle" fontFamily="Arial, sans-serif" fontSize="12">{reference.descriptor}</text>
                </svg>
              </div>
              <div className="p-6 flex flex-col flex-1">
                <h3 className="font-serif text-2xl mb-2">{reference.company}</h3>
                <p className="text-sm font-sans text-secondary mb-6">{reference.industry}</p>
                <dl className="font-sans text-sm leading-relaxed space-y-4 mb-7">
                  <div><dt className="font-medium mb-1">Ausgangslage</dt><dd className="text-muted-foreground">{reference.situation}</dd></div>
                  <div><dt className="font-medium mb-1">Vorgehen</dt><dd className="text-muted-foreground">{reference.approach}</dd></div>
                </dl>
                <dl className="mt-auto border-t border-border pt-5 space-y-5">
                  {reference.metrics.map((metric) => <div key={metric.label}><dd className="font-serif text-3xl text-secondary">{metric.value}</dd><dt className="font-sans text-sm text-muted-foreground mt-1">{metric.label}</dt></div>)}
                </dl>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}