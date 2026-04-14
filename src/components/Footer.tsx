import logo from "@/assets/logo.png";

interface FooterProps {
  onProtectedClick: () => void;
}

const Footer = ({ onProtectedClick }: FooterProps) => {
  const handleClick = (e: React.MouseEvent) => {
    e.preventDefault();
    onProtectedClick();
  };

  return (
    <footer className="border-t border-border py-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <img src={logo} alt="Logo" className="h-10 w-10 object-contain" />
        </div>

        <div className="flex items-center gap-6">
          {[
            { label: "Über mich", href: "#about" },
            { label: "Für Privatpersonen", href: "#private" },
            { label: "Für Unternehmen", href: "#enterprise" },
            { label: "Kontakt", href: "#contact" },
          ].map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={handleClick}
              className="font-sans text-sm text-muted-foreground hover:text-foreground transition-colors"
            >
              {link.label}
            </a>
          ))}
        </div>

        <p className="font-sans text-sm text-muted-foreground">
          © {new Date().getFullYear()} Dr. Lisa-Marlen Spathelf. Alle Rechte vorbehalten.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
