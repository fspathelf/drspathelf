const featured = {
  name: "Axel Sonnenstuhl",
  role: "Head of D2C / E-Commerce, TISSO Naturprodukte",
  text: "Besonders wertvoll fand ich, wie sie wissenschaftliches Wissen mit dem verbunden hat, was wir aus der tatsächlichen Anwendung und den vielen Rückmeldungen der Frauen gelernt haben. […] Ich habe Lisa als jemanden erlebt, die zuverlässig, ergebnisorientiert und medizinisch und wissenschaftlich sehr fundiert arbeitet, gleichzeitig aber immer im Blick hat, was bei den Menschen tatsächlich ankommt und ihnen weiterhilft.",
};

const testimonials = [
  {
    name: "Claudia Gebhardt",
    role: "Holistic Brand Marketing & Strategy",
    text: "Besonders wertvoll war für uns, dass Lisa nicht nur einzelne Inhaltsstoffe und Dosierungen bewertet, sondern immer das gesamte Produkt im Blick hat. […] Ihr Feedback war fundiert, klar strukturiert, pragmatisch und für uns direkt umsetzbar.",
  },
  {
    name: "Anna Fütterer",
    role: "Beraterin und Mutter",
    text: "Der Healthy Habits Newsletter ist für mich fester Bestandteil meines Alltags geworden. Die Inhalte sind fundiert, verständlich und vor allem direkt umsetzbar.",
  },
  {
    name: "Florian Metz",
    role: "Geschäftsführer",
    text: "Lisa hat mir auf Basis meiner Biomarker ein personalisiertes Nährstoffprofil erstellt, das genau auf meinen Bedarf abgestimmt war. Die gezielte Therapie hat mir geholfen, wieder voll in meine Kraft zu kommen.",
  },
];

const TestimonialsSection = () => {
  return (
    <section id="testimonials" className="bg-moos px-5 py-20 text-papier sm:px-8 lg:py-28">
      <div className="mx-auto max-w-7xl">
        <h2 className="text-4xl lg:text-5xl">Was andere sagen</h2>
        <figure className="mt-12 max-w-4xl">
          <blockquote className="font-serif text-2xl leading-snug lg:text-[2rem] lg:leading-snug">„{featured.text}“</blockquote>
          <figcaption className="mt-6 text-blatt">
            <span className="font-semibold text-papier">{featured.name}</span>, {featured.role}
          </figcaption>
        </figure>
        <div className="mt-16 grid gap-10 border-t border-blatt/30 pt-10 md:grid-cols-3">
          {testimonials.map((t) => (
            <figure key={t.name}>
              <blockquote className="text-lg leading-relaxed">„{t.text}“</blockquote>
              <figcaption className="mt-4 text-sm text-blatt">
                <span className="font-semibold text-papier">{t.name}</span>, {t.role}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
