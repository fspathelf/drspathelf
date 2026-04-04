import { ArrowRight, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import heroImg from "@/assets/hero-yoga.jpg";

const HeroSection = () => {
  return (
    <section id="home" className="pt-20 lg:pt-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Hero Image Container */}
        <div className="relative rounded-3xl overflow-hidden min-h-[500px] lg:min-h-[600px]">
          <img
            src={heroImg}
            alt="Yoga session at sunrise"
            className="absolute inset-0 w-full h-full object-cover"
            width={1920}
            height={1080}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-black/10" />

          {/* Content */}
          <div className="relative z-10 flex flex-col items-center justify-center text-center min-h-[500px] lg:min-h-[600px] px-4 py-16">
            <p className="text-primary-foreground/80 text-sm font-sans uppercase tracking-widest mb-4">
              Welcome to Samadhi Yoga
            </p>
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl xl:text-7xl text-primary-foreground font-medium leading-tight max-w-4xl mb-6">
              Welcome to Samadhi Yoga Studio
            </h1>
            <p className="text-primary-foreground/80 font-sans text-base lg:text-lg max-w-xl mb-8">
              Discover inner peace and transform your life through the ancient practice of yoga with our experienced instructors.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <Button className="bg-primary hover:bg-primary/90 text-primary-foreground rounded-full px-8 py-6 text-base font-sans">
                Join Us Today <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
              <Button className="bg-foreground hover:bg-foreground/90 text-background rounded-full px-8 py-6 text-base font-sans">
                Explore Our Classes <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </div>

            {/* Badge */}
            <div className="mt-10 flex items-center gap-2 bg-background/90 backdrop-blur-sm rounded-full px-5 py-2.5">
              <span className="font-sans text-sm font-medium text-foreground">500+ Successful Sessions</span>
              <div className="flex">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-primary text-primary" />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
