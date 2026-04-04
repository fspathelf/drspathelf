import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import classAshtanga from "@/assets/class-ashtanga.jpg";
import classHatha from "@/assets/class-hatha.jpg";
import classVinyasa from "@/assets/class-vinyasa.jpg";

const classes = [
  {
    image: classAshtanga,
    title: "Ashtanga Flow",
    description: "A dynamic and physically demanding style that follows a specific sequence of postures linked by breath.",
  },
  {
    image: classHatha,
    title: "Hatha Basics",
    description: "A gentle introduction to the most basic yoga postures. Perfect for beginners looking to start their yoga journey.",
  },
  {
    image: classVinyasa,
    title: "Vinyasa Power",
    description: "An energetic flow-based practice that connects movement with breath for a powerful, full-body workout.",
  },
];

const ClassesSection = () => {
  return (
    <section id="classes" className="py-20 lg:py-28 px-4 sm:px-6 lg:px-8 bg-cream-dark/30">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <p className="text-primary font-sans text-sm uppercase tracking-widest mb-3">Our Classes</p>
          <h2 className="font-serif text-3xl lg:text-4xl font-medium text-foreground">Our Yoga Class Offerings</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {classes.map((cls) => (
            <div key={cls.title} className="bg-background rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-shadow">
              <img
                src={cls.image}
                alt={cls.title}
                className="w-full h-56 object-cover"
                loading="lazy"
                width={800}
                height={600}
              />
              <div className="p-6">
                <h3 className="font-serif text-xl font-medium mb-3 text-foreground">{cls.title}</h3>
                <p className="font-sans text-sm text-muted-foreground leading-relaxed mb-4">{cls.description}</p>
                <a href="#schedule" className="inline-flex items-center text-sm font-medium text-primary hover:text-primary/80 font-sans">
                  View Schedule <ArrowRight className="ml-1 h-4 w-4" />
                </a>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <Button className="bg-foreground text-background hover:bg-foreground/90 rounded-full px-8 py-6 text-base font-sans">
            View All Classes
          </Button>
        </div>
      </div>
    </section>
  );
};

export default ClassesSection;
