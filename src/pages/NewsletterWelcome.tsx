import { ArrowLeft, ArrowUpRight, Check, Mail } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import logo from "@/assets/logo.png";
import lisaPortrait from "@/assets/lisa-newsletter.png";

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
            <a href={whatsappGroupUrl} target="_blank" rel="noreferrer" className="!whitespace-normal h-auto min-h-11 text-left leading-snug">
              <WhatsAppIcon className="mr-2 h-4 w-4 shrink-0" fill="currentColor" />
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
        <p className="mt-2 font-serif text-xl text-primary">Lisa</p>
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