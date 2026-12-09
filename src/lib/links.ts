/** Zentrale externe Links der Website. Hier anpassen, nicht in den Komponenten. */

/**
 * Online-Terminbuchung. Aktuell der bisher verlinkte TidyCal-Kalender;
 * durch Lisas eigenen Buchungslink (z. B. zeeg) ersetzen, sobald er existiert.
 */
export const BOOKING_URL = "https://tidycal.com/florianspathelf";

export const LINKTREE_URL = "https://linktr.ee/lisamarlen";

export const NEWSLETTER_URL = "https://healtyhabits.beehiiv.com";
export const NEWSLETTER_SUBSCRIBE_URL = "https://healtyhabits.beehiiv.com/subscribe";

export const CONTACT_EMAIL = "kontakt@drspathelf.de";

export function mailtoUrl(subject: string): string {
  return `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}`;
}
