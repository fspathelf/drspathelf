import heroImg from "@/assets/hero-yoga.jpg";

const HeroSection = () => {
  return (
    <section id="home" className="bg-wald px-5 text-papier sm:px-8">
      <div className="mx-auto grid max-w-7xl items-center gap-12 pb-20 pt-28 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] lg:gap-16 lg:pb-28 lg:pt-36">
        <div>
          <h1>
            <span className="mb-6 block font-sans text-lg text-blatt">Dr. med. Lisa-Marlen Spathelf</span>
            <span className="block text-[2.75rem] leading-[1.05] sm:text-6xl lg:text-[4.5rem]">
              Moderne Medizin trifft auf das Wissen der <span className="text-sanddorn">Natur.</span>
            </span>
          </h1>
          <p className="mt-8 max-w-md text-lg leading-relaxed text-blatt">
            Ärztin für Prävention, Healthy Longevity und Naturmedizin.
          </p>
          <div className="mt-10 flex flex-wrap gap-3">
            <a
              href="#termin"
              className="rounded-md bg-sanddorn px-7 py-4 font-semibold text-wald transition-colors hover:bg-papier"
            >
              Termin buchen
            </a>
            <a
              href="#newsletter"
              className="rounded-md border border-blatt/60 px-7 py-4 font-medium text-papier transition-colors hover:border-papier"
            >
              Newsletter abonnieren
            </a>
          </div>
        </div>
        <img
          src={heroImg}
          alt="Dr. Lisa-Marlen Spathelf im Grünen"
          className="h-[22rem] w-full rounded-[2rem] object-cover object-[18%_center] sm:h-[28rem] lg:h-[34rem]"
          width={1558}
          height={560}
        />
      </div>
    </section>
  );
};

export default HeroSection;
