import { BadgeCheck } from "lucide-react";
import aboutImage from "@/assets/about-lisa.jpg";

const badges = [
  "Approbierte Ärztin",
  "Nährstoffexpertin",
  "Wissenschaftliche Beratung",
  "Evidenzbasiert",
  "Personalisierte Therapie",
];

const AboutMeSection = () => {
  return (
    <section id="about" className="py-20 lg:py-28 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
        <div className="rounded-3xl overflow-hidden">
          <img
            src={aboutImage}
            alt="Dr. Lisa-Marlen Spathelf"
            className="w-full h-full object-cover aspect-square"
            loading="lazy"
            width={1024}
            height={1024}
          />
        </div>

        <div>
          <h2 className="font-serif text-4xl lg:text-5xl xl:text-6xl font-medium text-foreground leading-tight mb-6">
            Über mich
          </h2>
          <div className="font-sans text-base lg:text-lg text-muted-foreground leading-relaxed mb-8 space-y-4">
            <p>
              Ich bin Lisa-Marlen Spathelf, Ärztin, Nährstoffexpertin und
              medizinische Beraterin. Mich treibt die Frage an, wie wir Gesundheit
              langfristig erhalten können. Mit einem klaren Fokus auf Prävention,
              Longevity und natürliche, körpernahe Ansätze.
            </p>
            <p>
              In meiner Arbeit verbinde ich medizinisches Wissen mit konkreter
              Umsetzung. Ich entwickle individuelle Nährstoffstrategien auf Basis
              der vorliegenden Werte und aktueller wissenschaftlicher Erkenntnisse
              – so, dass sie wirklich passen und im Alltag umsetzbar sind.
            </p>
            <p>
              Heute begleite ich Hersteller und Marken im Bereich
              Nahrungsergänzung: von der wissenschaftlichen Produktentwicklung
              über Evidenz und Claims bis zur gezielten Ansprache der richtigen
              Zielgruppe. Meine Erfahrung aus der ärztlichen Arbeit mit
              individuellen Nährstoffstrategien fließt dabei direkt in die
              Produkte ein.
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            {badges.map((badge) => (
              <span
                key={badge}
                className="inline-flex items-center gap-2 bg-cream-dark/60 text-foreground rounded-full px-4 py-2 font-sans text-sm"
              >
                <BadgeCheck className="h-4 w-4 text-secondary" />
                {badge}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutMeSection;
