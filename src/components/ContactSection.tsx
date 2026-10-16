import { useState, type FormEvent } from "react";
import { Mail, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { contactSchema, createContactMailto, type ContactInput } from "@/lib/contact";

const fields = [
  { name: "name", label: "Name", autoComplete: "name" },
  { name: "company", label: "Unternehmen", autoComplete: "organization" },
  { name: "position", label: "Position", autoComplete: "organization-title" },
  { name: "email", label: "E-Mail", autoComplete: "email" },
] as const;

export default function ContactSection() {
  const [errors, setErrors] = useState<Partial<Record<keyof ContactInput, string>>>({});
  const [opened, setOpened] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setOpened(false);
    const result = contactSchema.safeParse(Object.fromEntries(new FormData(event.currentTarget)));
    if (!result.success) {
      const nextErrors: Partial<Record<keyof ContactInput, string>> = {};
      for (const issue of result.error.issues) {
        const key = issue.path[0] as keyof ContactInput;
        nextErrors[key] = issue.message;
      }
      setErrors(nextErrors);
      const first = result.error.issues[0]?.path[0];
      if (typeof first === "string") event.currentTarget.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
      return;
    }
    setErrors({});
    window.location.href = createContactMailto(result.data);
    setOpened(true);
  }

  return (
    <section id="contact" className="py-20 lg:py-28 px-4 sm:px-6 lg:px-8 bg-cream-dark/30">
      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 lg:gap-20">
        <div>
          <p className="font-sans text-sm text-primary mb-4">Kontakt</p>
          <h2 className="font-serif text-3xl lg:text-4xl font-medium mb-6">Lassen Sie uns über Ihr Vorhaben sprechen.</h2>
          <p className="font-sans text-base lg:text-lg text-muted-foreground leading-relaxed mb-6">Ob Produktentwicklung, wissenschaftliche Beratung oder langfristige Zusammenarbeit: Erzählen Sie mir, was Sie vorhaben und wobei Sie Unterstützung suchen.</p>
          <p className="font-sans text-sm text-muted-foreground mb-6">Sie erhalten in der Regel innerhalb von 2 Werktagen eine Antwort.</p>
          <a href="mailto:kontakt@drspathelf.de" className="inline-flex items-center gap-2 font-sans text-secondary break-all"><Mail className="h-5 w-5 shrink-0" />kontakt@drspathelf.de</a>
        </div>
        <form onSubmit={handleSubmit} noValidate className="space-y-6">
          <div className="grid sm:grid-cols-2 gap-5">
            {fields.map((field) => (
              <div key={field.name} className="space-y-2">
                <Label htmlFor={`contact-${field.name}`}>{field.label}</Label>
                <Input id={`contact-${field.name}`} name={field.name} type={field.name === "email" ? "email" : "text"} autoComplete={field.autoComplete} required maxLength={field.name === "email" ? 255 : 100} aria-invalid={Boolean(errors[field.name])} aria-describedby={errors[field.name] ? `error-${field.name}` : undefined} className="h-12" />
                {errors[field.name] && <p id={`error-${field.name}`} className="text-sm text-destructive" role="alert">{errors[field.name]}</p>}
              </div>
            ))}
          </div>
          <div className="space-y-2">
            <Label htmlFor="contact-message">Nachricht</Label>
            <Textarea id="contact-message" name="message" required maxLength={1000} rows={6} aria-invalid={Boolean(errors.message)} aria-describedby={errors.message ? "error-message" : undefined} />
            {errors.message && <p id="error-message" className="text-sm text-destructive" role="alert">{errors.message}</p>}
          </div>
          <p className="font-sans text-sm text-muted-foreground">Ihre Anfrage wird in Ihrem E-Mail-Programm geöffnet. Bitte senden Sie die E-Mail dort ab.</p>
          <Button type="submit" size="lg" className="rounded-full px-8 font-sans">Anfrage per E-Mail öffnen <ArrowRight className="ml-2 h-4 w-4" /></Button>
          {opened && <p role="status" className="font-sans text-sm text-secondary">Die E-Mail-Übergabe wurde gestartet. Ihre Anfrage ist noch nicht versendet. Falls sich kein E-Mail-Programm öffnet, schreiben Sie direkt an kontakt@drspathelf.de.</p>}
        </form>
      </div>
    </section>
  );
}