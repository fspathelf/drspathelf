import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqData = [
  { q: "What should I bring to my first class?", a: "Just bring yourself, comfortable clothing, and a water bottle. We provide yoga mats and props for all our students." },
  { q: "Do I need prior experience?", a: "Not at all! We offer classes for all levels, from complete beginners to advanced practitioners. Our Hatha Basics class is perfect for newcomers." },
  { q: "How early should I arrive?", a: "We recommend arriving 10-15 minutes before your first class to get settled and meet your instructor." },
  { q: "Can I try a class before committing?", a: "Yes! We offer a complimentary first class for all new students so you can experience our studio before making a commitment." },
  { q: "What styles of yoga do you offer?", a: "We offer Hatha, Vinyasa, Ashtanga, Prenatal, Restorative, and Yin Yoga. Each style caters to different needs and preferences." },
  { q: "Are private sessions available?", a: "Absolutely! We offer private one-on-one sessions with our instructors. Contact us to schedule a personalized session." },
  { q: "What is your cancellation policy?", a: "You can cancel or reschedule a class up to 4 hours before the start time without any penalty." },
  { q: "Do you offer online classes?", a: "Yes, we offer a selection of live-streamed classes as well as on-demand recorded sessions for our members." },
  { q: "Is parking available?", a: "Yes, we have a dedicated parking lot with ample space for all students. Street parking is also available nearby." },
  { q: "Can I freeze my membership?", a: "Yes, you can freeze your membership for up to 30 days per year. Just contact our front desk to make arrangements." },
];

const FAQSection = () => {
  const half = Math.ceil(faqData.length / 2);
  const leftCol = faqData.slice(0, half);
  const rightCol = faqData.slice(half);

  return (
    <section className="py-20 lg:py-28 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <p className="text-primary font-sans text-sm uppercase tracking-widest mb-3">FAQ</p>
          <h2 className="font-serif text-3xl lg:text-4xl font-medium text-foreground">Frequently Asked Questions</h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-12">
          {[leftCol, rightCol].map((col, colIndex) => (
            <Accordion key={colIndex} type="single" collapsible>
              {col.map((item, index) => (
                <AccordionItem key={index} value={`item-${colIndex}-${index}`} className="border-border">
                  <AccordionTrigger className="font-sans text-sm font-medium text-foreground hover:no-underline text-left">
                    {item.q}
                  </AccordionTrigger>
                  <AccordionContent className="font-sans text-sm text-muted-foreground leading-relaxed">
                    {item.a}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQSection;
