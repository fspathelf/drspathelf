import { Link } from "react-router-dom";
import { CONTACT_EMAIL, LINKTREE_URL } from "@/lib/links";

interface FooterProps {
  onProtectedClick: () => void;
}

const navLinks = [
  { label: "Woran ich arbeite", href: "#enterprise" },
  { label: "Projekte", href: "#references" },
  { label: "Newsletter", href: "#newsletter" },
  { label: "Über mich", href: "#about" },
  { label: "Termin buchen", href: "#termin" },
  { label: "Kontakt", href: "#contact" },
];

const linkClass = "text-blatt transition-colors hover:text-papier";

const Footer = ({ onProtectedClick }: FooterProps) => {
  return (
    <footer className="bg-wald px-5 py-14 text-sm text-papier sm:px-8">
      <div className="mx-auto grid max-w-7xl gap-10 md:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)_minmax(0,1fr)]">
        <div>
          <p className="font-serif text-2xl">Dr. med. Lisa-Marlen Spathelf</p>
          <p className="mt-2 text-blatt">Natur als Basis. Wissenschaft als Kompass.</p>
          <a href={`mailto:${CONTACT_EMAIL}`} className={`mt-6 inline-block ${linkClass}`}>
            {CONTACT_EMAIL}
          </a>
        </div>
        <ul className="space-y-3">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a href={link.href} className={linkClass}>
                {link.label}
              </a>
            </li>
          ))}
        </ul>
        <ul className="space-y-3">
          <li>
            <a href={LINKTREE_URL} target="_blank" rel="noopener noreferrer" className={linkClass}>
              Linktree
            </a>
          </li>
          <li>
            <Link to="/impressum" className={linkClass}>Impressum</Link>
          </li>
          <li>
            <Link to="/datenschutz" className={linkClass}>Datenschutz</Link>
          </li>
          <li>
            <button type="button" onClick={onProtectedClick} className={linkClass}>
              Archiv
            </button>
          </li>
        </ul>
      </div>
      <p className="mx-auto mt-12 max-w-7xl border-t border-moos pt-6 text-blatt">
        © {new Date().getFullYear()} Dr. med. Lisa-Marlen Spathelf
      </p>
    </footer>
  );
};

export default Footer;
