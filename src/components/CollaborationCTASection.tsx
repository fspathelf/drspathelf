import { Button } from "@/components/ui/button";
import { Calendar, Handshake } from "lucide-react";

const CollaborationCTASection = () => {
  return (
    <section id="collaboration" className="py-20 lg:py-28 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <div className="bg-cream-dark/50 rounded-3xl px-8 py-14 lg:px-16 lg:py-20 text-center">
          <h2 className="font-serif text-4xl lg:text-5xl xl:text-6xl font-medium text-foreground leading-tight mb-6">
            Interesse an einer Zusammenarbeit?
          </h2>
          <p className="font-sans text-base lg:text-lg text-muted-foreground leading-relaxed mb-10 max-w-2xl mx-auto">
            Ob persönliche Beratung oder Kooperation für dein Unternehmen —
            lass uns gemeinsam herausfinden, wie ich dich unterstützen kann.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button
              size="lg"
              className="rounded-full px-8 py-6 text-base font-sans"
              asChild
            >
              <a href="#schedule">
                <Calendar className="mr-2 h-5 w-5" />
                Termin auswählen
              </a>
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="rounded-full px-8 py-6 text-base font-sans border-foreground/20"
              asChild
            >
              <a href="mailto:kontakt@drspathelf.de?subject=Kooperationsanfrage">
                <Handshake className="mr-2 h-5 w-5" />
                Kooperation anfragen
              </a>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CollaborationCTASection;
