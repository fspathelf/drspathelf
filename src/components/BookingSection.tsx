import { BOOKING_URL, mailtoUrl } from "@/lib/links";

const analysisSteps = [
  "Du sendest mir deine Anfrage. Ich schicke dir den Anamnesebogen und den Weg, auf dem du Blutwerte, Wearable-Daten und weitere Befunde sicher übermittelst.",
  "Ich werte alles aus und melde mich mit einem Termin für unser Gespräch.",
  "Im Gespräch (90 Minuten) besprechen wir deine Ergebnisse und deine Strategie für Lebensstil und Nährstoffe.",
];

export default function BookingSection() {
  return (
    <section id="termin" className="bg-wald px-5 py-20 text-papier sm:px-8 lg:py-28">
      <div className="mx-auto max-w-7xl">
        <h2 className="text-4xl lg:text-5xl">Termin buchen</h2>

        <article className="mt-12 grid gap-10 rounded-[2rem] bg-papier p-8 text-wald sm:p-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)] lg:gap-16 lg:p-14">
          <div>
            <h3 className="text-3xl lg:text-4xl">Nährstoffanalyse und Lebensstil-Coaching</h3>
            <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
              Für dich, wenn du deine Gesundheit langfristig und gezielt stärken willst. Ein Termin pro Monat, freitags.
            </p>
            <p className="mt-8 font-serif text-4xl">325 €</p>
            <p className="mt-1 text-muted-foreground">inklusive Auswertung und Gespräch. Jedes Follow-up (20 Minuten): 75 €.</p>
            <a
              href={mailtoUrl("Anfrage Nährstoffanalyse und Lebensstil-Coaching")}
              className="mt-8 inline-block rounded-md bg-sanddorn px-7 py-4 font-semibold text-wald transition-colors hover:bg-wald hover:text-papier"
            >
              Analyse anfragen
            </a>
          </div>
          <ol className="space-y-6 self-center">
            {analysisSteps.map((step, index) => (
              <li key={step} className="grid grid-cols-[2.5rem_minmax(0,1fr)] gap-4 border-t border-border pt-6">
                <span className="font-serif text-2xl text-sanddorn-tief">{index + 1}</span>
                <span className="text-lg leading-relaxed">{step}</span>
              </li>
            ))}
          </ol>
        </article>

        <div className="mt-6 grid gap-6 md:grid-cols-2">
          <article className="rounded-2xl border border-moos p-8">
            <h3 className="text-2xl">Kennenlern-Call für Unternehmen</h3>
            <p className="mt-2 text-blatt">20 Minuten</p>
            <p className="mt-4 leading-relaxed text-blatt">Wir klären, ob und wie eine Zusammenarbeit im Bereich Medical Advisory passt.</p>
            <a
              href={BOOKING_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-block rounded-md border border-blatt/60 px-6 py-3 font-semibold transition-colors hover:border-papier"
            >
              Kennenlern-Call buchen
            </a>
          </article>
          <article className="rounded-2xl border border-moos p-8">
            <h3 className="text-2xl">Strategie-Call</h3>
            <p className="mt-2 text-blatt">45 Minuten, für bestehende Klientinnen und Klienten</p>
            <p className="mt-4 leading-relaxed text-blatt">Wir besprechen Fortschritte und passen deine Strategie an.</p>
            <a
              href={BOOKING_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-block rounded-md border border-blatt/60 px-6 py-3 font-semibold transition-colors hover:border-papier"
            >
              Strategie-Call buchen
            </a>
          </article>
        </div>
      </div>
    </section>
  );
}
