const Footer = () => {
  return (
    <footer className="border-t border-border py-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        {/* Logo */}
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-full border-2 border-foreground flex items-center justify-center">
            <span className="font-serif text-xs font-bold">A</span>
          </div>
          <span className="font-serif text-lg font-semibold">Ananda</span>
        </div>

        {/* Links */}
        <div className="flex items-center gap-6">
          {["Home", "About", "Classes", "Pricing", "Contact"].map((link) => (
            <a
              key={link}
              href={`#${link.toLowerCase()}`}
              className="font-sans text-sm text-muted-foreground hover:text-foreground transition-colors"
            >
              {link}
            </a>
          ))}
        </div>

        {/* Copyright */}
        <p className="font-sans text-sm text-muted-foreground">
          © {new Date().getFullYear()} Ananda Yoga. All rights reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
