import { ArrowRight, Check } from "lucide-react";
import { Button } from "@/components/ui/button";

const plans = [
  {
    name: "Basic",
    price: "$49",
    period: "/month",
    features: ["4 Classes per month", "Access to basic classes", "Free yoga mat rental", "Community events access"],
    popular: false,
  },
  {
    name: "Intermediate",
    price: "$69",
    period: "/month",
    features: ["8 Classes per month", "Access to all class levels", "Free yoga mat rental", "1 Guest pass per month", "Workshop discounts"],
    popular: true,
  },
  {
    name: "Advanced",
    price: "$89",
    period: "/month",
    features: ["Unlimited classes", "Priority booking", "Free equipment", "2 Guest passes per month", "All workshops included", "Private session discount"],
    popular: false,
  },
  {
    name: "Prenatal",
    price: "$79",
    period: "/month",
    features: ["8 Prenatal classes", "Specialized instructors", "Comfort equipment provided", "Nutrition guidance", "Community support group"],
    popular: false,
  },
];

const PricingSection = () => {
  return (
    <section id="pricing" className="py-20 lg:py-28 px-4 sm:px-6 lg:px-8 bg-cream-dark/30">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <p className="text-primary font-sans text-sm uppercase tracking-widest mb-3">Pricing</p>
          <h2 className="font-serif text-3xl lg:text-4xl font-medium text-foreground">Flexible Pricing Options</h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={`bg-background rounded-2xl p-6 border ${plan.popular ? "border-primary shadow-lg ring-2 ring-primary/20" : "border-border"} relative`}
            >
              {plan.popular && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-primary text-primary-foreground text-xs font-sans font-medium px-3 py-1 rounded-full">
                  Popular
                </span>
              )}
              <h3 className="font-serif text-xl font-medium text-foreground mb-1">{plan.name}</h3>
              <div className="mb-5">
                <span className="font-serif text-4xl font-semibold text-foreground">{plan.price}</span>
                <span className="font-sans text-sm text-muted-foreground">{plan.period}</span>
              </div>

              <div className="space-y-3 mb-6">
                {plan.features.map((feature) => (
                  <div key={feature} className="flex items-start gap-2">
                    <Check className="h-4 w-4 text-sage mt-0.5 flex-shrink-0" />
                    <span className="font-sans text-sm text-muted-foreground">{feature}</span>
                  </div>
                ))}
              </div>

              <Button
                className={`w-full rounded-full font-sans text-sm ${
                  plan.popular
                    ? "bg-primary text-primary-foreground hover:bg-primary/90"
                    : "bg-foreground text-background hover:bg-foreground/90"
                }`}
              >
                Purchase Now <ArrowRight className="ml-1 h-4 w-4" />
              </Button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PricingSection;
