import { Users, Heart, Layers, Wind } from "lucide-react";

const features = [
  {
    icon: Users,
    title: "Personalized Guidance",
    description: "Receive one-on-one attention from our certified yoga instructors who tailor each session to your needs.",
  },
  {
    icon: Heart,
    title: "Mindful Practices",
    description: "Learn meditation and breathing techniques that promote mental clarity and emotional balance.",
  },
  {
    icon: Layers,
    title: "Diverse Classes",
    description: "Choose from a wide variety of yoga styles including Hatha, Vinyasa, Ashtanga, and more.",
  },
  {
    icon: Wind,
    title: "Relaxing Atmosphere",
    description: "Practice in our beautifully designed studio space that promotes tranquility and focus.",
  },
];

const FeaturesSection = () => {
  return (
    <section className="py-20 lg:py-28 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <p className="text-primary font-sans text-sm uppercase tracking-widest mb-3">Why Choose Us</p>
          <h2 className="font-serif text-3xl lg:text-4xl font-medium text-foreground">What Makes Us Different</h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="text-center p-6 rounded-2xl bg-cream-dark/50 hover:bg-cream-dark transition-colors"
            >
              <div className="w-14 h-14 mx-auto mb-5 rounded-full bg-sage-light flex items-center justify-center">
                <feature.icon className="h-6 w-6 text-sage" />
              </div>
              <h3 className="font-serif text-lg font-medium mb-3 text-foreground">{feature.title}</h3>
              <p className="font-sans text-sm text-muted-foreground leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;
