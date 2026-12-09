import aboutImage from "@/assets/about-lisa.jpg";

const AboutMeSection = () => {
  return (
    <section id="about" className="bg-papier px-5 py-20 sm:px-8 lg:py-28">
      <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-24">
        <img
          src={aboutImage}
          alt="Porträt von Dr. Lisa-Marlen Spathelf"
          className="aspect-[4/5] w-full max-w-md rounded-[2rem] object-cover"
          loading="lazy"
          width={800}
          height={1066}
        />
        <div className="max-w-xl">
          <h2 className="text-4xl lg:text-5xl">Über mich</h2>
          <div className="mt-8 space-y-5 text-lg leading-relaxed text-muted-foreground">
            <p className="font-serif text-2xl leading-snug text-foreground">
              Ich bin Lisa-Marlen, Ärztin und Medical Advisor mit einem besonderen Interesse an Prävention und der Frage,
              wie wir möglichst lange gesund bleiben.
            </p>
            <p>
              Nach meiner klinischen und wissenschaftlichen Arbeit beschäftige ich mich heute vor allem mit Healthy
              Longevity, Mikronährstoffen und Naturmedizin, für Menschen und für Unternehmen.
            </p>
            <p>Als Mutter von drei Kindern liegt mir außerdem Frauen- und Familiengesundheit besonders am Herzen.</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutMeSection;
