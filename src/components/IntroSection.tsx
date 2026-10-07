const IntroSection = () => {
  return (
    <section className="py-16 lg:py-24 px-6 sm:px-8">
      <div className="max-w-2xl mx-auto text-center">
        <h2 className="font-serif text-3xl lg:text-4xl font-medium text-foreground mb-6 lg:mb-8">
          Gesundheit langfristig erhalten.
        </h2>
        <p className="font-sans text-base lg:text-[1.0625rem] text-muted-foreground leading-relaxed">
          Ich verbinde medizinisches Wissen mit dem, was unser Körper von Natur aus braucht. Prävention bedeutet für
          mich, ganzheitlich hinzuschauen, die Grundlagen – Schlaf, Bewegung, Ernährung, Naturkontakt und Regeneration –
          zu stärken und dort gezielt mit moderner Diagnostik und Nährstoffen zu ergänzen, wo es sinnvoll ist.
        </p>
        <div className="mx-auto mt-8 lg:mt-10 h-px w-12 bg-primary/60" />
        <p className="mt-6 font-serif text-lg lg:text-xl text-foreground tracking-wide">
          Natur als Basis. Wissenschaft als Kompass.
        </p>
      </div>
    </section>
  );
};

export default IntroSection;
