import { useState } from "react";
import { Menu, X, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import logo from "@/assets/logo.png";

interface NavbarProps {
  onProtectedClick: () => void;
}

const Navbar = ({ onProtectedClick }: NavbarProps) => {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { label: "Über mich", href: "#about" },
    { label: "Für Privatpersonen", href: "#private" },
    { label: "Für Unternehmen", href: "#enterprise" },
  ];

  const handleNavClick = (e: React.MouseEvent) => {
    e.preventDefault();
    onProtectedClick();
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-background/95 backdrop-blur-sm border-b border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-20">
          <a href="#home" className="flex items-center gap-2">
            <img src={logo} alt="Logo" className="h-10 w-10 object-contain" />
          </a>

          <div className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={handleNavClick}
                className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
              >
                {link.label}
              </a>
            ))}
          </div>

          <div className="hidden lg:block">
            <Button
              onClick={onProtectedClick}
              className="bg-foreground text-background hover:bg-foreground/90 rounded-full px-6 font-sans text-sm"
            >
              Kontakt <ArrowRight className="ml-1 h-4 w-4" />
            </Button>
          </div>

          <button className="lg:hidden" onClick={() => setIsOpen(!isOpen)}>
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {isOpen && (
          <div className="lg:hidden pb-4 border-t border-border pt-4">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="block py-2 text-sm font-medium text-muted-foreground hover:text-foreground"
                onClick={(e) => {
                  setIsOpen(false);
                  handleNavClick(e);
                }}
              >
                {link.label}
              </a>
            ))}
            <Button
              onClick={() => {
                setIsOpen(false);
                onProtectedClick();
              }}
              className="mt-3 w-full bg-foreground text-background hover:bg-foreground/90 rounded-full font-sans text-sm"
            >
              Kontakt <ArrowRight className="ml-1 h-4 w-4" />
            </Button>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
