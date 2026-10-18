import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import heroImg from "@/assets/hero-yoga.jpg";

const trustPoints = [
  "Approbierte Ärztin",
  "Evidenzbasierte Produktentwicklung",
  "Personalisierung auf Biomarker-Basis",
];

const HeroSection = () => {
  return (
    <section id="home" className="pt-20 lg:pt-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="relative rounded-3xl overflow-hidden min-h-[500px] lg:min-h-[600px]">
          <img
            src={heroImg}
            alt="Dr. Lisa-Marlen Spathelf"
            className="absolute inset-0 w-full h-full object-cover"
            width={1920}
            height={1080}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-black/10" />

          <div className="relative z-10 flex flex-col items-end justify-center text-right min-h-[500px] lg:min-h-[600px] px-5 sm:px-12 lg:px-20 pt-24 pb-10">
            <div className="flex flex-col items-end max-w-2xl">
              <p className="text-primary-foreground/80 font-sans text-[0.6875rem] sm:text-[0.8125rem] uppercase tracking-[0.2em] mb-5">
                FÜR NAHRUNGSERGÄNZUNGS-HERSTELLER & MARKEN
              </p>
              <h1 className="font-serif text-3xl sm:text-[2.25rem] lg:text-[2.75rem] xl:text-[3.25rem] text-primary-foreground font-medium leading-tight mb-6">
                Dr. med. Lisa-Marlen Spathelf
              </h1>
              <p className="font-serif text-lg sm:text-xl lg:text-2xl text-primary-foreground italic leading-snug mb-5">
                Aus Ihrem Nahrungsergänzungsmittel wird ein wissenschaftlich fundiertes Produkt, dem Ihre Kunden vertrauen.
              </p>
              <p className="font-sans text-sm sm:text-base lg:text-lg text-primary-foreground/90 leading-relaxed mb-8">
                Ärztin und Expertin für Mikronährstoffe & personalisierte Nahrungsergänzung: von der Rezeptur über Evidenz und Claims bis zur Personalisierung.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 mb-8">
              <Button
                asChild
                className="bg-primary hover:bg-primary/90 text-primary-foreground rounded-full px-8 py-6 text-base font-sans"
              >
                <a href="#contact">Zusammenarbeit anfragen <ArrowRight className="ml-2 h-4 w-4" /></a>
              </Button>
              <Button
                asChild
                variant="outline"
                className="bg-background/10 text-primary-foreground border-primary-foreground/40 hover:bg-background/20 hover:text-primary-foreground rounded-full px-8 py-6 text-base font-sans backdrop-blur-sm"
              >
                <a href="#enterprise">Leistungen für Hersteller <ArrowRight className="ml-2 h-4 w-4" /></a>
              </Button>
            </div>

            <p className="font-sans text-xs sm:text-sm text-primary-foreground/75">
              {trustPoints.join(" · ")}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
