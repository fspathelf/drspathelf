import { ArrowLeft, ArrowUpRight, Check, Mail } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import logo from "@/assets/logo.png";
import lisaPortrait from "@/assets/lisa-newsletter.png";
import signatureAsset from "@/assets/signature.png.asset.json";

const WhatsAppIcon = ({ className, fill }: { className?: string; fill?: string }) => (
  <svg viewBox="0 0 24 24" className={className} fill={fill} xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413" />
  </svg>
);

const whatsappGroupUrl = "https://chat.whatsapp.com/JMXD6TgQrPT8Ayw38RXkoN?utm_source=healtyhabits.beehiiv.com&utm_medium=newsletter&utm_campaign=willkommen-bei-healthy-habits";

const newsletterIssues = [
  { date: "07. Juni 2026", title: "Mein Mikronährstoffguide für Schwangerschaft & Stillzeit", description: "Ein fundierter Leitfaden für eine bedarfsgerechte Versorgung in einer besonderen Lebensphase.", href: "https://healtyhabits.beehiiv.com/p/mikronaehrstoffguide-schwangerschaft-stillzeit" },
  { date: "28. März 2026", title: "Warum haben immer mehr Menschen Allergien?", description: "Was hinter dem Anstieg steckt – und sieben konkrete Micro-Habits für deinen Alltag.", href: "https://healtyhabits.beehiiv.com/p/warum-immer-mehr-allergien" },
  { date: "15. Februar 2026", title: "Erkältungswelle im Februar", description: "Fünf alltagstaugliche Micro-Habits für dein Immunsystem-Upgrade.", href: "https://healtyhabits.beehiiv.com/p/erkaeltungswelle-februar-immunsystem-upgrade" },
  { date: "11. Januar 2026", title: "Anti-entzündliche Ernährung: Kleiner Hebel mit großer Wirkung", description: "Wie kleine Veränderungen auf dem Teller Entzündungsprozesse positiv beeinflussen können.", href: "https://healtyhabits.beehiiv.com/p/anti-entzuendliche-ernaehrung-neujahr" },
  { date: "21. Dezember 2025", title: "Fermente: Warum dich Vergorenes richtig gesund macht", description: "Wissenswertes rund um Fermente, Darmgesundheit und einfache Rezepte für die ganze Familie.", href: "https://healtyhabits.beehiiv.com/p/fermente-gesundheit-rezepte" },
  { date: "09. November 2025", title: "So kommst du infektfrei durch den Winter", description: "Eine 111-Tage-Challenge für starke Abwehrkräfte und gesunde Winterroutinen.", href: "https://healtyhabits.beehiiv.com/p/infektfrei-winter-challenge" },
];

const benefits = [
  {
    title: "Wissen, das du direkt umsetzen kannst.",
    text: "Ich übersetze aktuelle Forschung zu Healthy Longevity in kleine, konkrete Schritte für deinen Alltag. Ohne Hype und ohne dass du jedem neuen Trend hinterherlaufen musst.",
  },
  {
    title: "Gewohnheiten, die bleiben.",
    text: "Wir suchen uns gemeinsam einzelne Healthy Habits aus und bauen sie Schritt für Schritt ein, bis sie ganz selbstverständlich die ersetzen, die dir nicht guttun.",
  },
  {
    title: "Menschen, die dich mitziehen.",
    text: "Allein dranzubleiben ist schwer, zusammen geht es leichter. In der Community tauschst du dich mit anderen aus, holst dir Motivation und merkst, dass du nicht die Einzige oder der Einzige bist, der mal hängt.",
  },
  {
    title: "Expertinnen und Experten live.",
    text: "In regelmäßigen Live-Sessions und Webinaren kannst du deine Fragen direkt stellen.",
  },
  {
    title: "Echte Begegnungen vor Ort.",
    text: "In lokalen Gruppen lernst du Gleichgesinnte kennen und kannst gesunde Gewohnheiten gemeinsam leben, ob beim Spaziergang, beim Sport oder beim Kochen.",
  },
];

const NewsletterWelcome = () => (
  <main className="min-h-screen bg-background text-foreground">
    <header className="absolute inset-x-0 top-0 z-20">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 sm:px-8">
        <Link to="/" aria-label="Zur Startseite" className="flex items-center gap-3">
          <img src={logo} alt="Logo Dr. Lisa Spathelf" className="h-11 w-11 object-contain" />
          <span className="hidden font-serif text-lg font-medium text-primary-foreground sm:block">Dr. Lisa Spathelf</span>
        </Link>
        <Button asChild variant="outline" className="border-primary-foreground/40 bg-background/10 text-primary-foreground hover:bg-background hover:text-foreground">
          <Link to="/"><ArrowLeft className="mr-2 h-4 w-4" /> Zur Website</Link>
        </Button>
      </div>
    </header>

    <section className="relative isolate min-h-[720px] overflow-hidden bg-secondary">
      <img src={lisaPortrait} alt="Dr. Lisa-Marlen Spathelf" className="absolute inset-0 h-full w-full object-cover object-[58%_center] sm:object-[65%_center] lg:object-[72%_center]" />
      <div className="absolute inset-0 bg-gradient-to-r from-foreground/95 via-foreground/75 to-foreground/10" />
      <div className="relative mx-auto flex min-h-[720px] max-w-7xl items-center px-5 pb-16 pt-28 sm:px-8">
        <div className="max-w-2xl text-primary-foreground">
          <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-primary-foreground/30 bg-background/10 px-4 py-2 font-sans text-sm backdrop-blur-sm">
            <span className="flex h-5 w-5 items-center justify-center rounded-full bg-primary"><Check className="h-3 w-3" /></span>
            Anmeldung erfolgreich bestätigt
          </div>
          <p className="mb-4 font-sans text-sm uppercase tracking-[0.18em] text-primary">Healthy Habits Newsletter</p>
          <h1 className="mb-5 font-serif text-5xl font-medium leading-[1.05] sm:text-6xl lg:text-7xl">Schön, dass du da bist.</h1>
          <p className="mb-6 font-serif text-2xl italic text-primary sm:text-3xl">Ab jetzt wird gesund leben leichter.</p>
        </div>
      </div>
    </section>

    <section className="px-5 py-20 sm:px-8 lg:py-28">
      <div className="mx-auto max-w-4xl">
        <p className="font-sans text-lg leading-relaxed text-muted-foreground sm:text-xl">Du weißt längst, dass Bewegung, guter Schlaf, gutes Essen und weniger Stress dir guttun. Das Wissen ist selten das Problem. Schwierig ist es, das im echten Leben durchzuziehen: neben Job, Kindern, Terminen und Tagen, an denen einfach nichts klappt.</p>
        <p className="mt-7 font-serif text-2xl font-medium text-foreground sm:text-3xl">Genau dabei unterstützt dich Healthy Habits.</p>

        <h2 className="mt-16 font-serif text-4xl font-medium leading-tight sm:text-5xl">Das bekommst du:</h2>
        <ul className="mt-10 space-y-8">
          {benefits.map((benefit, index) => (
            <li key={benefit.title} className="flex gap-6">
              <span className="font-serif text-3xl text-primary">{String(index + 1).padStart(2, "0")}</span>
              <div>
                <p className="mb-2 font-sans text-lg font-semibold sm:text-xl">{benefit.title}</p>
                <p className="font-sans leading-relaxed text-muted-foreground">{benefit.text}</p>
              </div>
            </li>
          ))}
        </ul>

        <div className="mt-14 rounded-lg border border-border bg-cream-dark/50 p-7 sm:p-9">
          <Button asChild size="lg" className="w-full bg-[#25D366] text-white hover:bg-[#1EBE5D] sm:w-auto">
            <a href={whatsappGroupUrl} target="_blank" rel="noreferrer" className="!whitespace-normal h-auto min-h-14 text-left leading-snug">
              <span className="mr-3 flex h-14 items-center" aria-hidden="true">
                <WhatsAppIcon className="!h-11 !w-11 shrink-0" fill="currentColor" />
              </span>
              Jetzt der Healthy Habits Community auf WhatsApp beitreten
            </a>
          </Button>
          <p className="mt-6 flex items-start gap-3 font-sans text-sm leading-relaxed text-muted-foreground">
            <Mail className="mt-0.5 h-4 w-4 shrink-0 text-secondary" />
            <span>Damit dich nichts verpasst: Speichere <span className="font-semibold text-foreground">lisa@newsletter.drspathelf.de</span> als Kontakt. So landen deine Healthy Habits im Posteingang und nicht im Spam.</span>
          </p>
        </div>

        <div className="mt-16">
          <h2 className="font-serif text-3xl font-medium sm:text-4xl">Und jetzt zu dir:</h2>
          <p className="mt-5 font-sans text-lg leading-relaxed text-muted-foreground">Welche Gewohnheit möchtest du gerade gern in deinem Leben etablieren, und welche würdest du lieber loswerden? Teil es in der Community oder antworte einfach auf meine nächste Mail. Ich lese alles.</p>
        </div>

        <p className="mt-14 font-serif text-2xl italic text-foreground">Schön, dass du dabei bist!</p>
        <img src={signatureAsset.url} alt="Unterschrift: deine Lisa-Marlen" className="mt-6 h-16 w-auto sm:h-20" />
        <p className="mt-2 font-serif text-xl text-primary">Lisa-Marlen</p>
      </div>
    </section>

    <section className="bg-cream-dark/50 px-5 py-20 sm:px-8 lg:py-28">
      <div className="mx-auto max-w-7xl">
        <div className="mb-12 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div><p className="mb-3 font-sans text-sm uppercase tracking-[0.18em] text-primary">Zum Einlesen</p><h2 className="font-serif text-4xl font-medium sm:text-5xl">Bisherige Ausgaben</h2></div>
          <a href="https://healtyhabits.beehiiv.com/archive" target="_blank" rel="noreferrer" className="inline-flex items-center font-sans text-sm font-semibold text-secondary hover:text-foreground">Alle Ausgaben ansehen <ArrowUpRight className="ml-2 h-4 w-4" /></a>
        </div>
        <div className="grid gap-px overflow-hidden rounded-lg border border-border bg-border md:grid-cols-2 lg:grid-cols-3">
          {newsletterIssues.map((issue, index) => (
            <a key={issue.title} href={issue.href} target="_blank" rel="noreferrer" className="group flex min-h-72 flex-col bg-background p-7 transition-colors hover:bg-sage-light/60">
              <div className="mb-10 flex items-start justify-between"><span className="font-serif text-3xl text-primary">{String(index + 1).padStart(2, "0")}</span><ArrowUpRight className="h-5 w-5 text-muted-foreground transition-transform group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-secondary" /></div>
              <p className="mb-3 font-sans text-xs uppercase tracking-[0.14em] text-muted-foreground">{issue.date}</p>
              <h3 className="mb-4 font-serif text-2xl font-medium leading-tight">{issue.title}</h3>
              <p className="mt-auto font-sans text-sm leading-relaxed text-muted-foreground">{issue.description}</p>
            </a>
          ))}
        </div>
      </div>
    </section>

    <section className="bg-secondary px-5 py-20 text-center text-secondary-foreground sm:px-8">
      <div className="mx-auto max-w-2xl">
        <h2 className="font-serif text-4xl font-medium sm:text-5xl">Auf viele gesunde Gewohnheiten.</h2>
        <p className="mx-auto mt-5 max-w-xl font-sans leading-relaxed text-secondary-foreground/75">Die nächste Ausgabe landet direkt in deinem Postfach. Bis dahin findest du im Archiv weitere fundierte Impulse.</p>
        <Button asChild className="mt-8 bg-primary text-primary-foreground hover:bg-primary/90"><a href="https://healtyhabits.beehiiv.com/archive" target="_blank" rel="noreferrer">Zum Newsletter-Archiv <ArrowUpRight className="ml-2 h-4 w-4" /></a></Button>
      </div>
    </section>

    <footer className="border-t border-border px-5 py-8 sm:px-8">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 sm:flex-row">
        <div className="flex items-center gap-2"><img src={logo} alt="" className="h-8 w-8 object-contain" /><span className="font-serif font-medium">Dr. Lisa Spathelf</span></div>
        <p className="font-sans text-xs text-muted-foreground">© {new Date().getFullYear()} Dr. Lisa-Marlen Spathelf</p>
      </div>
    </footer>
  </main>
);

export default NewsletterWelcome;