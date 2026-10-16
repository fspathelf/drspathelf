import { Check } from "lucide-react";
import aboutImg from "@/assets/about-yoga.jpg";

const checkItems = [
  "Certified Trainers",
  "Personalized Guidance",
  "Holistic Wellness",
  "Diverse Classes",
  "Mindful Practices",
];

const AboutSection = () => {
  return (
    <section id="about-yoga" className="py-20 lg:py-28 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Image */}
          <div className="rounded-3xl overflow-hidden">
            <img
              src={aboutImg}
              alt="Yoga practice in studio"
              className="w-full h-[400px] lg:h-[550px] object-cover"
              loading="lazy"
              width={800}
              height={1000}
            />
          </div>

          {/* Content */}
          <div>
            <p className="text-primary font-sans text-sm uppercase tracking-widest mb-3">About Us</p>
            <h2 className="font-serif text-3xl lg:text-4xl font-medium text-foreground mb-6">
              About Samadhi Yoga Studio
            </h2>
            <p className="font-sans text-muted-foreground leading-relaxed mb-8">
              At Samadhi Yoga Studio, we believe in the transformative power of yoga. Our mission is to create a welcoming
              space where individuals of all levels can explore their practice, find inner peace, and build a stronger
              connection between mind, body, and spirit. With experienced instructors and a variety of class offerings, we
              are here to guide you on your wellness journey.
            </p>

            <div className="space-y-4">
              {checkItems.map((item) => (
                <div key={item} className="flex items-center gap-3">
                  <div className="w-6 h-6 rounded-full bg-sage-light flex items-center justify-center flex-shrink-0">
                    <Check className="h-3.5 w-3.5 text-sage" />
                  </div>
                  <span className="font-sans text-sm font-medium text-foreground">{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
