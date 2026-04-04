import { ArrowRight, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import newsletterBg from "@/assets/newsletter-bg.jpg";

const NewsletterSection = () => {
  return (
    <section className="py-20 lg:py-28 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="relative rounded-3xl overflow-hidden min-h-[350px]">
          <img
            src={newsletterBg}
            alt="Peaceful yoga setting"
            className="absolute inset-0 w-full h-full object-cover"
            loading="lazy"
            width={1200}
            height={600}
          />
          <div className="absolute inset-0 bg-black/50" />

          <div className="relative z-10 flex flex-col items-center justify-center text-center min-h-[350px] px-6 py-12">
            <h2 className="font-serif text-3xl lg:text-4xl text-primary-foreground font-medium mb-4">
              Join Our Newsletter
            </h2>
            <p className="font-sans text-primary-foreground/80 text-sm max-w-md mb-8">
              Stay updated with our latest classes, workshops, and wellness tips delivered straight to your inbox.
            </p>

            <div className="flex flex-col sm:flex-row gap-3 w-full max-w-md">
              <div className="relative flex-1">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  type="email"
                  placeholder="Enter your email"
                  className="pl-10 rounded-full bg-background/95 border-0 font-sans"
                />
              </div>
              <Button className="bg-primary text-primary-foreground hover:bg-primary/90 rounded-full px-6 font-sans">
                Subscribe <ArrowRight className="ml-1 h-4 w-4" />
              </Button>
            </div>

            <p className="font-sans text-primary-foreground/60 text-xs mt-4">
              No Spam, Only Genuine Updates
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default NewsletterSection;
