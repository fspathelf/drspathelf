import { Star } from "lucide-react";

const testimonials = [
  {
    name: "Jessica Reynolds",
    rating: 5,
    text: "Samadhi Yoga Studio has completely transformed my life. The instructors are incredibly knowledgeable and create such a welcoming environment. I've seen improvements in both my physical and mental health.",
  },
  {
    name: "Michael Torres",
    rating: 5,
    text: "I was a complete beginner when I started at Samadhi, and the team made me feel so comfortable. The Hatha Basics class was the perfect starting point. Now I attend classes three times a week!",
  },
  {
    name: "Priya Sharma",
    rating: 5,
    text: "The prenatal yoga classes with Emma were exactly what I needed during my pregnancy. Her expertise and gentle guidance made every session feel safe and deeply relaxing.",
  },
];

const TestimonialsSection = () => {
  return (
    <section id="testimonials" className="py-20 lg:py-28 px-4 sm:px-6 lg:px-8 bg-cream-dark/30">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <p className="text-primary font-sans text-sm uppercase tracking-widest mb-3">Testimonials</p>
          <h2 className="font-serif text-3xl lg:text-4xl font-medium text-foreground">What Our Students Say</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial) => (
            <div key={testimonial.name} className="bg-background rounded-2xl p-6 border border-border">
              <div className="flex mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-primary text-primary" />
                ))}
              </div>
              <p className="font-sans text-sm text-muted-foreground leading-relaxed mb-5 italic">
                "{testimonial.text}"
              </p>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-sage-light flex items-center justify-center">
                  <span className="font-serif text-sm font-medium text-sage">
                    {testimonial.name.split(" ").map((n) => n[0]).join("")}
                  </span>
                </div>
                <span className="font-sans text-sm font-medium text-foreground">{testimonial.name}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
