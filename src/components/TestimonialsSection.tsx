import testimonial1 from "@/assets/testimonial-1.jpg";
import testimonial2 from "@/assets/testimonial-2.jpg";
import testimonial3 from "@/assets/testimonial-3.jpg";

const testimonials = [
  {
    image: testimonial1,
    name: "Axel Sonnenstuhl",
    role: "Head of eCommerce, TISSO Naturprodukte",
    text: "Die Zusammenarbeit mit Lisa war für uns bei TISSO ein echter Mehrwert. Sie hat eine fundierte Studie umgesetzt und die Ergebnisse in ein starkes E-Mail-Programm übersetzt. Der ‚Zyklus Coach' macht medizinisches Wissen verständlich und alltagstauglich und hat gleichzeitig Vertrauen aufgebaut und neue Kundinnen gewonnen. Lisa verbindet wissenschaftliche Tiefe mit klarer, kundenzentrierter Kommunikation – genau das macht den Unterschied.",
  },
  {
    image: testimonial2,
    name: "Florian Metz",
    role: "Geschäftsführer",
    text: "Lisa hat mir auf Basis meiner Biomarker ein personalisiertes Nährstoffprofil erstellt, das genau auf meinen Bedarf abgestimmt war. Die gezielte Therapie hat mir geholfen, wieder voll in meine Kraft zu kommen. Ich kann Lisa allen empfehlen, die sich gesundheitlich und mental auf höchstem Level bewegen wollen!",
  },
  {
    image: testimonial3,
    name: "Anna Fütterer",
    role: "Beraterin und Mutter",
    text: "Der ‚Healthy Habits' Newsletter ist für mich fester Bestandteil meines Alltags geworden. Die Inhalte sind fundiert, verständlich und vor allem direkt umsetzbar. Ich habe meine Routinen Schritt für Schritt verbessert und spüre im Alltag mehr Energie, Klarheit und Balance – ohne mich zu überfordern.",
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
