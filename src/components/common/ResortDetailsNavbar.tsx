import { cn } from "@/lib/utils";
import fullLogo from "@/assets/icons/full-logo.png";

const navLinks = [
  { label: "Explore Destination", href: "#" },
  { label: "Top Attractions", href: "#" },
  { label: "Discover Pakistan", href: "#" },
  { label: "Contact Us", href: "#" },
];

export default function ResortDetailsNavbar() {
  return (
    <header className="sticky top-0 z-50 bg-white shadow-xl">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-10 h-[72px] flex items-center gap-6">
        <a href="/" className="shrink-0 flex items-center">
          <img
            src={fullLogo}
            alt="Tourism Development Corporation of Punjab"
            className="h-10 w-auto object-contain"
          />
        </a>

        <nav className="hidden md:flex flex-1 items-center justify-center gap-10">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className={cn(
                "text-sm text-muted-foreground hover:text-foreground transition-colors",
                "font-medium"
              )}
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="ml-auto shrink-0">
          <button
            type="button"
            className="bg-primary text-white rounded-md px-6 py-2 text-sm font-medium hover:bg-primary/90 transition-colors"
          >
            LOG IN
          </button>
        </div>
      </div>
    </header>
  );
}

