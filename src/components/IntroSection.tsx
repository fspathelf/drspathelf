const foundations = [
  "Bewegung",
  "Ernährung",
  "Schlaf",
  "Regeneration",
  "Soziales Umfeld",
  "Natur- und Umweltfaktoren",
];

const IntroSection = () => {
  return (
    <section id="haltung" className="px-5 py-20 sm:px-8 lg:py-28">
      <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)] lg:gap-24">
        <div className="max-w-2xl">
          <h2 className="text-4xl leading-tight lg:text-5xl">Prävention beginnt bei den Grundlagen.</h2>
          <p className="mt-8 text-lg leading-relaxed text-muted-foreground">
            Ich verbinde medizinisches Wissen mit dem, was unser Körper von Natur aus braucht. Prävention bedeutet für
            mich, ganzheitlich hinzuschauen: die Grundlagen stärken, Risiken frühzeitig erkennen und dort gezielt mit
            moderner Diagnostik und Nährstoffen ergänzen, wo es sinnvoll ist.
          </p>
          <p className="mt-10 font-serif text-2xl text-sanddorn-tief">Natur als Basis. Wissenschaft als Kompass.</p>
        </div>
        <div>
          <h3 className="font-sans text-base font-semibold">Die Grundlagen</h3>
          <ul className="mt-4 border-t border-border">
            {foundations.map((item) => (
              <li key={item} className="border-b border-border py-4 font-serif text-2xl">
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
};

export default IntroSection;
