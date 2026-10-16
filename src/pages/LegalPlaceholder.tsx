import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import logo from "@/assets/logo.png";

export default function LegalPlaceholder({ type }: { type: "impressum" | "datenschutz" }) {
  const isImprint = type === "impressum";
  const title = isImprint ? "Impressum" : "Datenschutz";
  return (
    <main className="min-h-screen bg-background px-6 py-12 lg:py-20">
      <div className="max-w-3xl mx-auto">
        <Link to="/" aria-label="Zur Startseite"><img src={logo} alt="Dr. Lisa-Marlen Spathelf" className="h-12 w-12 object-contain mb-12" /></Link>
        <h1 className="font-serif text-4xl lg:text-5xl mb-8">{title}</h1>
        <div className="border-l-2 border-primary pl-6 space-y-5 font-sans text-muted-foreground leading-relaxed">
          <p className="font-medium text-foreground">Platzhalter – rechtliche Angaben werden ergänzt.</p>
          <p>{isImprint ? "Hier werden die vollständigen, geprüften Angaben zur Anbieterin ergänzt. Dieser Platzhalter ist kein vollständiges Impressum." : "Hier wird eine geprüfte Datenschutzerklärung ergänzt. Dieser Platzhalter ist keine vollständige Datenschutzerklärung."}</p>
          <p>{isImprint ? "Noch zu ergänzen: ladungsfähige Anschrift, gesetzlich erforderliche Kontaktangaben, zuständige Kammer, Berufsbezeichnung und berufsrechtliche Angaben sowie weitere gegebenenfalls erforderliche Pflichtangaben." : "Noch zu ergänzen: Verantwortliche und Kontaktdaten, Zwecke und Rechtsgrundlagen der Datenverarbeitung, eingesetzte Dienste, Empfänger, Speicherdauer und Ihre Rechte."}</p>
        </div>
        <Button asChild variant="outline" className="rounded-full mt-10"><Link to="/"><ArrowLeft className="mr-2 h-4 w-4" />Zur Startseite</Link></Button>
      </div>
    </main>
  );
}