import { ArrowRight } from "lucide-react";
import offerNutrient from "@/assets/offer-nutrient.jpg";
import offerProduct from "@/assets/offer-product.jpg";
import offerNewsletter from "@/assets/offer-newsletter.jpg";

interface OffersSectionProps {
  onProtectedClick: () => void;
}

const offers = [
  {
    image: offerNutrient,
    title: "Biomarkerbasierte Nährstofftherapie",
    description:
      "Wir finden heraus, was deinem Körper wirklich fehlt und entwickeln darauf basierend eine gezielte, evidenzbasierte Nährstofftherapie.",
  },
  {
    image: offerProduct,
    title: "Wissenschaftliche Produktentwicklung & Advisory",
    description:
      "Ich entwickle evidenzbasierte Nährstoffprodukte, die wirken und Vertrauen schaffen.",
  },
  {
    image: offerNewsletter,
    title: "Healthy Habits Newsletter",
    description:
      "Du verstehst, was wirklich wirkt und setzt gesunde Gewohnheiten konkret im Alltag um. Ausgewählte Produkte werden evidenzbasiert eingeordnet und glaubwürdig integriert.",
  },
];

const OffersSection = ({ onProtectedClick }: OffersSectionProps) => {
  return (
    <section id="offers" className="py-20 lg:py-28 px-4 sm:px-6 lg:px-8 bg-cream-dark/30">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <p className="text-primary font-sans text-sm uppercase tracking-widest mb-3">
            Was ich anbiete
          </p>
          <h2 className="font-serif text-3xl lg:text-4xl font-medium text-foreground">
            Angebote
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {offers.map((offer) => (
            <div
              key={offer.title}
              className="bg-background rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-shadow flex flex-col"
            >
              <img
                src={offer.image}
                alt={offer.title}
                className="w-full h-64 object-cover"
                loading="lazy"
                width={800}
                height={800}
              />
              <div className="p-6 flex flex-col flex-1 text-center">
                <h3 className="font-serif text-xl font-medium mb-3 text-foreground">
                  {offer.title}
                </h3>
                <p className="font-sans text-sm text-muted-foreground leading-relaxed mb-6 flex-1">
                  {offer.description}
                </p>
                <button
                  onClick={onProtectedClick}
                  className="mt-auto inline-flex items-center justify-center gap-2 bg-secondary text-secondary-foreground hover:bg-secondary/90 transition-colors rounded-md py-3 px-6 font-sans text-sm font-medium"
                >
                  Mehr erfahren <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default OffersSection;
