import { ArrowRight } from "lucide-react";
import retreatImg from "@/assets/retreat-peru.jpg";

const RetreatSection = () => {
  return (
    <section className="py-20 lg:py-28 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="relative rounded-3xl overflow-hidden min-h-[400px]">
          <img
            src={retreatImg}
            alt="Peru yoga retreat destination"
            className="absolute inset-0 w-full h-full object-cover"
            loading="lazy"
            width={1200}
            height={600}
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/50 to-black/20" />

          <div className="relative z-10 flex items-center min-h-[400px] px-8 lg:px-16">
            <div className="bg-background/95 backdrop-blur-sm rounded-2xl p-8 lg:p-10 max-w-md">
              <p className="text-primary font-sans text-sm uppercase tracking-widest mb-3">Yoga Retreat</p>
              <h2 className="font-serif text-2xl lg:text-3xl font-medium text-foreground mb-4">
                Our next yoga travel destination is Peru
              </h2>
              <p className="font-sans text-sm text-muted-foreground leading-relaxed mb-6">
                Join us for a transformative yoga retreat in the breathtaking landscapes of Peru. Experience ancient
                traditions and deepen your practice.
              </p>
              <a href="#" className="inline-flex items-center text-sm font-medium text-primary hover:text-primary/80 font-sans">
                Read More <ArrowRight className="ml-1 h-4 w-4" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default RetreatSection;
