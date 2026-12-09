export interface NewsletterIssue {
  date: string;
  title: string;
  description: string;
  href: string;
}

/** Ausgaben des Healthy Habits Newsletters, neueste zuerst. */
export const newsletterIssues: NewsletterIssue[] = [
  { date: "07. Juni 2026", title: "Mein Mikronährstoffguide für Schwangerschaft & Stillzeit", description: "Ein fundierter Leitfaden für eine bedarfsgerechte Versorgung in einer besonderen Lebensphase.", href: "https://healtyhabits.beehiiv.com/p/new-post-656b" },
  { date: "28. März 2026", title: "Warum haben immer mehr Menschen Allergien?", description: "Was hinter dem Anstieg steckt – und sieben konkrete Micro-Habits für deinen Alltag.", href: "https://healtyhabits.beehiiv.com/p/warum-immer-mehr-allergien" },
  { date: "15. Februar 2026", title: "Erkältungswelle im Februar", description: "Fünf alltagstaugliche Micro-Habits für dein Immunsystem-Upgrade.", href: "https://healtyhabits.beehiiv.com/p/5-micro-habits-gegen-die-erka-ltungswelle" },
  { date: "11. Januar 2026", title: "Anti-entzündliche Ernährung: Kleiner Hebel mit großer Wirkung", description: "Wie kleine Veränderungen auf dem Teller Entzündungsprozesse positiv beeinflussen können.", href: "https://healtyhabits.beehiiv.com/p/anti-entz-ndliche-ern-hrung" },
  { date: "21. Dezember 2025", title: "Fermente: Warum dich Vergorenes richtig gesund macht", description: "Wissenswertes rund um Fermente, Darmgesundheit und einfache Rezepte für die ganze Familie.", href: "https://healtyhabits.beehiiv.com/p/fermente-warum-dich-vergorenes-richtig-gesund-macht" },
  { date: "09. November 2025", title: "So kommst du infektfrei durch den Winter", description: "Eine 111-Tage-Challenge für starke Abwehrkräfte und gesunde Winterroutinen.", href: "https://healtyhabits.beehiiv.com/p/so-kommst-du-infektfrei-durch-den-winter" },
];
