import { ArrowRight, FlaskConical, Users, FileCheck, Fingerprint, BookOpen, Presentation } from "lucide-react";
import { Button } from "@/components/ui/button";

const services = [
  { title: "Rezeptur- & Produktentwicklung", icon: FlaskConical, text: "Von der wissenschaftlichen Idee zur durchdachten Rezeptur: Inhaltsstoffe, Kombinationen und Dosierungen mit klarer Zielsetzung." },
  { title: "Wissenschaftliches Advisory & Beiratsrolle", icon: Users, text: "Wissenschaftliche Orientierung für strategische Entscheidungen und eine langfristige Zusammenarbeit auf Augenhöhe." },
  { title: "Evidenz, Studien & Claims", icon: FileCheck, text: "Einordnung der Studienlage und wissenschaftliche Dokumentation als Grundlage für regulatorisch saubere Kommunikation." },
  { title: "Personalisierungskonzepte", icon: Fingerprint, text: "Biomarker, Bedarfsanalyse und Dosierung: individuelle Bedürfnisse in nachvollziehbare Produktkonzepte übersetzen." },
  { title: "Wissenschaftlich fundierter Content & Aufklärung", icon: BookOpen, text: "Komplexe Zusammenhänge verständlich vermitteln – glaubwürdig, fundiert und auf Ihre Zielgruppe abgestimmt." },
  { title: "Schulungen für Teams & Vertrieb", icon: Presentation, text: "Wissen, das Ihre Teams sicher anwenden und im Gespräch verständlich weitergeben können." },
];
const steps = [
  { title: "Erstgespräch", text: "Ihre Ziele, Herausforderungen und Erwartungen kennenlernen." },
  { title: "Analyse & Konzept", text: "Die Ausgangslage prüfen und einen fundierten Fahrplan entwickeln." },
  { title: "Umsetzung", text: "Rezeptur, Evidenz und Kommunikation gezielt zusammenbringen." },
  { title: "Begleitung & Evaluation", text: "Ergebnisse einordnen und die nächsten Schritte gemeinsam gestalten." },
];

export default function EnterpriseSection() {
  return (
    <section id="enterprise" className="py-20 lg:py-28 px-4 sm:px-6 lg:px-8 bg-cream-dark/30">
      <div className="max-w-7xl mx-auto">
        <div className="max-w-3xl mx-auto text-center mb-14">
          <p className="font-sans text-sm text-primary mb-4">KOOPERATIONSMÖGLICHKEITEN</p>
          <h2 className="font-serif text-3xl lg:text-4xl font-medium text-foreground mb-6">Wissenschaft, die Ihre Produkte glaubwürdig macht.</h2>
          <p className="font-sans text-base lg:text-lg text-muted-foreground leading-relaxed">Ich begleite Ihre Marke, Ihr Gründungsteam oder Ihr Unternehmen von der Rezeptur bis zur Kommunikation: evidenzbasiert, regulatorisch sauber und auf Ihre Zielgruppe abgestimmt.</p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map(({ title, icon: Icon, text }) => (
            <article key={title} className="bg-background border border-border rounded-lg p-7">
              <Icon className="h-7 w-7 text-secondary mb-5" strokeWidth={1.5} />
              <h3 className="font-serif text-xl font-medium mb-3">{title}</h3>
              <p className="font-sans text-sm text-muted-foreground leading-relaxed">{text}</p>
            </article>
          ))}
        </div>
        <div className="mt-16 lg:mt-20">
          <h3 className="font-serif text-2xl lg:text-3xl font-medium text-center mb-10">So arbeiten wir zusammen</h3>
          <ol className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {steps.map((step, index) => (
              <li key={step.title} className="border-t border-primary/40 pt-5">
                <span className="font-serif text-3xl text-primary">0{index + 1}</span>
                <h4 className="font-serif text-xl my-3">{step.title}</h4>
                <p className="font-sans text-sm text-muted-foreground leading-relaxed">{step.text}</p>
              </li>
            ))}
          </ol>
          <div className="text-center mt-10"><Button asChild size="lg" className="bg-gold hover:bg-gold-light text-primary-foreground rounded-full px-8 font-sans"><a href="#contact">Zusammenarbeit anfragen <ArrowRight className="ml-2 h-4 w-4" /></a></Button></div>
        </div>
      </div>
    </section>
  );
}