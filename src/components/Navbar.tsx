import { useState } from "react";
import { Menu, X } from "lucide-react";
import logo from "@/assets/logo.png";

const navLinks = [
  { label: "Woran ich arbeite", href: "#enterprise" },
  { label: "Projekte", href: "#references" },
  { label: "Newsletter", href: "#newsletter" },
  { label: "Über mich", href: "#about" },
];

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav aria-label="Hauptnavigation" className="fixed inset-x-0 top-0 z-50 bg-wald px-5 text-papier sm:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="flex h-16 items-center justify-between gap-6 lg:h-20">
          <a href="#home" className="flex items-center gap-3">
            <img src={logo} alt="" className="h-9 w-9 rounded-full bg-papier object-contain p-0.5" />
            <span className="font-serif text-lg">Dr. Lisa-Marlen Spathelf</span>
          </a>

          <div className="hidden items-center gap-8 lg:flex">
            {navLinks.map((link) => (
              <a key={link.href} href={link.href} className="text-sm text-blatt transition-colors hover:text-papier">
                {link.label}
              </a>
            ))}
            <a
              href="#termin"
              className="rounded-md bg-sanddorn px-5 py-2.5 text-sm font-semibold text-wald transition-colors hover:bg-papier"
            >
              Termin buchen
            </a>
          </div>

          <button
            type="button"
            className="flex h-11 w-11 items-center justify-center rounded-md lg:hidden"
            aria-label={isOpen ? "Menü schließen" : "Menü öffnen"}
            aria-expanded={isOpen}
            aria-controls="mobile-menu"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {isOpen && (
          <div id="mobile-menu" className="border-t border-moos pb-5 pt-3 lg:hidden">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="block py-3 text-base text-blatt hover:text-papier"
                onClick={() => setIsOpen(false)}
              >
                {link.label}
              </a>
            ))}
            <a
              href="#termin"
              onClick={() => setIsOpen(false)}
              className="mt-3 block rounded-md bg-sanddorn py-3 text-center font-semibold text-wald"
            >
              Termin buchen
            </a>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
