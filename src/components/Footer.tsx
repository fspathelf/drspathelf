import { Linkedin, Instagram } from "lucide-react";
import { Link } from "react-router-dom";
import logo from "@/assets/logo.png";

interface FooterProps {
  onProtectedClick: () => void;
}

const Footer = ({ onProtectedClick }: FooterProps) => {
  const handleClick = (e: React.MouseEvent) => {
    e.preventDefault();
    onProtectedClick();
  };

  const navLinks = [
    { label: "Über mich", href: "#about" },
    { label: "Kooperationsmöglichkeiten", href: "#enterprise" },
    { label: "Für Privatpersonen", href: "#private" },
    { label: "Referenzen", href: "#references" },
    { label: "Kontakt", href: "#contact" },
    { label: "Newsletter", href: "#newsletter" },
  ];

  const socials = [
    {
      label: "LinkedIn",
      href: "https://www.linkedin.com",
      Icon: Linkedin,
    },
    {
      label: "Instagram",
      href: "https://www.instagram.com",
      Icon: Instagram,
    },
  ];

  return (
    <footer className="border-t border-border py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto flex flex-col items-center gap-8">
        <img src={logo} alt="Logo" className="h-12 w-12 object-contain" />

        <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-3">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={link.href === "#newsletter" ? handleClick : undefined}
              className="font-sans text-sm text-muted-foreground hover:text-foreground transition-colors"
            >
              {link.label}
            </a>
          ))}
          <Link to="/impressum" className="font-sans text-sm text-muted-foreground hover:text-foreground transition-colors">Impressum</Link>
          <Link to="/datenschutz" className="font-sans text-sm text-muted-foreground hover:text-foreground transition-colors">Datenschutz</Link>
        </div>

        <div className="flex items-center gap-4">
          {socials.map(({ label, href, Icon }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={label}
              className="flex h-10 w-10 items-center justify-center rounded-full bg-gold text-primary-foreground hover:bg-gold-light transition-colors"
            >
              <Icon className="h-5 w-5" />
            </a>
          ))}
        </div>

        <p className="font-sans text-sm text-muted-foreground text-center">
          © {new Date().getFullYear()} Dr. Lisa-Marlen Spathelf. Alle Rechte vorbehalten.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
