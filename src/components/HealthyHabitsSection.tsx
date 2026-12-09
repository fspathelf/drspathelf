import { newsletterIssues } from "@/data/newsletter";
import { NEWSLETTER_SUBSCRIBE_URL, NEWSLETTER_URL } from "@/lib/links";

const latestIssues = newsletterIssues.slice(0, 3);

export default function HealthyHabitsSection() {
  return (
    <section id="newsletter" className="px-5 py-20 sm:px-8 lg:py-28">
      <div className="mx-auto grid max-w-7xl gap-14 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.3fr)] lg:gap-24">
        <div className="max-w-lg">
          <h2 className="text-4xl lg:text-5xl">Healthy Habits</h2>
          <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
            Mein Newsletter über Healthy Longevity, Naturmedizin und gesunde Gewohnheiten, die ins echte Leben passen.
            Aktuelle Forschung, übersetzt in kleine Schritte für deinen Alltag.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
            <a
              href={NEWSLETTER_SUBSCRIBE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-md bg-wald px-7 py-4 font-semibold text-papier transition-colors hover:bg-moos"
            >
              Newsletter abonnieren
            </a>
            <a
              href={NEWSLETTER_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-sanddorn-tief underline decoration-sanddorn decoration-2 underline-offset-4 hover:text-wald"
            >
              Alle Ausgaben lesen
            </a>
          </div>
          <p className="mt-4 text-sm text-muted-foreground">Kostenlos, jederzeit abbestellbar. Die Anmeldung läuft über beehiiv.</p>
        </div>
        <div>
          <h3 className="font-sans text-base font-semibold">Die letzten Ausgaben</h3>
          <ul className="mt-4 border-t border-wald">
            {latestIssues.map((issue) => (
              <li key={issue.href} className="border-b border-border">
                <a href={issue.href} target="_blank" rel="noopener noreferrer" className="group block py-6">
                  <span className="text-sm text-muted-foreground">{issue.date}</span>
                  <span className="mt-1 block font-serif text-2xl group-hover:text-sanddorn-tief">{issue.title}</span>
                  <span className="mt-2 block leading-relaxed text-muted-foreground">{issue.description}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
