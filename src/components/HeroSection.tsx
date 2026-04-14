import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import heroImg from "@/assets/hero-yoga.jpg";

interface HeroSectionProps {
  onProtectedClick: () => void;
}

const HeroSection = ({ onProtectedClick }: HeroSectionProps) => {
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

          <div className="relative z-10 flex flex-col items-end justify-center text-right min-h-[500px] lg:min-h-[600px] px-8 sm:px-12 lg:px-16 py-16">
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl xl:text-7xl text-primary-foreground font-medium leading-tight max-w-4xl mb-4">
              Dr. Lisa-Marlen Spathelf
            </h1>
            <p className="text-primary-foreground/80 font-sans text-lg lg:text-xl tracking-wide mb-10">
              Ärztin | Nährstoffexpertin | Coach
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <Button
                onClick={onProtectedClick}
                className="bg-primary hover:bg-primary/90 text-primary-foreground rounded-full px-8 py-6 text-base font-sans"
              >
                Für Privatpersonen <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
              <Button
                onClick={onProtectedClick}
                className="bg-foreground hover:bg-foreground/90 text-background rounded-full px-8 py-6 text-base font-sans"
              >
                Für Unternehmen <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
