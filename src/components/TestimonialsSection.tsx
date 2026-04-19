import testimonial1 from "@/assets/testimonial-1.jpg";
import testimonial2 from "@/assets/testimonial-2.jpg";
import testimonial3 from "@/assets/testimonial-3.jpg";

const testimonials = [
  {
    image: testimonial1,
    name: "Anna Schmidt",
    role: "Unternehmerin, 42",
    text: "Dank der biomarkerbasierten Nährstofftherapie habe ich endlich verstanden, was meinem Körper wirklich fehlt. Innerhalb weniger Wochen hatte ich spürbar mehr Energie und Klarheit im Alltag.",
  },
  {
    image: testimonial2,
    name: "Markus Weber",
    role: "CEO, Health-Startup",
    text: "Die wissenschaftliche Beratung von Dr. Spathelf war für unsere Produktentwicklung von unschätzbarem Wert. Evidenzbasiert, fundiert und absolut vertrauenswürdig — genau das, was unser Unternehmen brauchte.",
  },
  {
    image: testimonial3,
    name: "Julia Hoffmann",
    role: "Newsletter-Abonnentin",
    text: "Der Healthy Habits Newsletter ist das Beste, was ich abonniert habe. Wissenschaftlich fundiert, alltagstauglich und ohne Marketing-Bullshit. Ich habe meine Routinen komplett überarbeitet.",
  },
];

const TestimonialsSection = () => {
  return (
    <section id="testimonials" className="py-20 lg:py-28 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <p className="text-primary font-sans text-sm uppercase tracking-widest mb-3">
            Stimmen
          </p>
          <h2 className="font-serif text-3xl lg:text-4xl font-medium text-foreground">
            Was Klient:innen sagen
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((t) => (
            <article
              key={t.name}
              className="bg-cream-dark/40 rounded-2xl p-8 flex flex-col items-center text-center"
            >
              <img
                src={t.image}
                alt={t.name}
                className="w-24 h-24 rounded-full object-cover mb-6"
                loading="lazy"
                width={512}
                height={512}
              />
              <p className="font-serif text-base lg:text-lg italic text-foreground leading-relaxed mb-6">
                „{t.text}"
              </p>
              <div className="mt-auto">
                <p className="font-sans font-medium text-foreground">{t.name}</p>
                <p className="font-sans text-sm text-muted-foreground">{t.role}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
