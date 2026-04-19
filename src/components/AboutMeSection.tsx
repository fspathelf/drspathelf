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
          <p className="font-sans text-base lg:text-lg text-muted-foreground leading-relaxed mb-8">
            Ich bin Dr. Lisa-Marlen Spathelf — Ärztin, Nährstoffexpertin und Coach.
            Meine Arbeit verbindet medizinische Tiefe mit klarer, alltagstauglicher
            Kommunikation. Ich helfe Privatpersonen und Unternehmen dabei,
            wissenschaftlich fundierte Entscheidungen für mehr Gesundheit, Energie
            und Klarheit zu treffen — biomarkerbasiert, evidenzbasiert und immer
            persönlich.
          </p>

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
