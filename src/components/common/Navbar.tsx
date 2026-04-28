import { useEffect, useState } from "react";
const NAV_SOLID = "#162C17";
import { cn } from "@/lib/utils";
import { FaMagnifyingGlass, FaChevronDown, FaPhone, FaBars } from "react-icons/fa6";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import logo from "@/assets/logo.png";
import { FaFacebook, FaInstagram, FaLinkedinIn, FaTiktok, FaYoutube } from "react-icons/fa6";


const topNavLinks = [
  { label: "Home", href: "#", active: true },
  { label: "Profile", href: "#" },
  { label: "Leadership", href: "#" },
  { label: "Contact Us", href: "#" },
];

const mainNavLinks = [
  { label: "Top Regions", hasDropdown: true },
  { label: "Book Online", hasDropdown: true },
  { label: "Plan A Trip", hasDropdown: false },
  { label: "TDCP Resorts", hasDropdown: true },
  { label: "News & Events", hasDropdown: true },
];

const socialLinks = [
  { Icon: FaFacebook, label: "Facebook", href: "#" },
  { Icon: FaInstagram, label: "Instagram", href: "#" },
  { Icon: FaYoutube, label: "YouTube", href: "#" },
  { Icon: FaTiktok, label: "TikTok", href: "#" },
  { Icon: FaLinkedinIn, label: "LinkedIn", href: "#" },
];

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return (
    <header className="fixed top-0 left-0 right-0 z-50">
      {/* Gradient bg — visible only when not scrolled */}
      <div
        className={cn(
          "absolute inset-0 pointer-events-none transition-opacity duration-500",
          scrolled ? "opacity-0" : "opacity-100",
        )}
        style={{
          background: `linear-gradient(to bottom, ${NAV_SOLID} 0%, rgba(22,44,23,0) 100%)`,
        }}
      />
      {/* Solid bg — visible only when scrolled */}
      <div
        className={cn(
          "absolute inset-0 pointer-events-none transition-opacity duration-500",
          scrolled ? "opacity-100" : "opacity-0",
        )}
        style={{ background: NAV_SOLID }}
      />

      <div className="relative z-10">
        {/* ── Top Row ── */}
        <div className="border-b border-white/15">
          <div className="max-w-[1400px] mx-auto px-6 lg:px-10 h-10 flex items-center justify-between">
            {/* Top nav links */}
            <nav className="hidden md:flex items-center gap-6">
              {topNavLinks.map(({ label, href, active }) => (
                <a
                  key={label}
                  href={href}
                  className={cn(
                    "text-xs font-medium tracking-wide transition-colors",
                    active ? "text-primary" : "text-white/75 hover:text-white",
                  )}
                >
                  {label}
                </a>
              ))}
            </nav>

            {/* Social icons + search */}
            <div className="hidden md:flex items-center gap-4 ml-auto">
              <div className="flex items-center gap-2.5">
                {socialLinks.map(({ Icon, label, href }) => (
                  <a
                    key={label}
                    href={href}
                    aria-label={label}
                    className="w-6 h-6 rounded-full border border-white/30 flex items-center justify-center text-white/65 hover:text-white hover:border-white/60 transition-all"
                  >
                    <Icon size={11} />
                  </a>
                ))}
              </div>

              <div className="relative flex items-center">
                <FaMagnifyingGlass
                  size={11}
                  className="absolute left-3 text-white/40 pointer-events-none"
                />
                <input
                  type="text"
                  placeholder="Search..."
                  className="bg-white/10 border border-white/20 text-white placeholder:text-white/35 text-xs rounded-full pl-8 pr-4 py-1.5 w-44 focus:outline-none focus:border-white/50 focus:bg-white/15 transition-all"
                />
              </div>
            </div>

            {/* Mobile hamburger */}
            <Sheet>
              <SheetTrigger asChild>
                <button
                  className="md:hidden text-white/90 p-1.5 ml-auto"
                  aria-label="Open navigation"
                >
                  <FaBars size={20} />
                </button>
              </SheetTrigger>
              <SheetContent
                side="right"
                className="w-80 border-white/10"
                style={{ background: NAV_SOLID }}
              >
                <SheetHeader>
                  <SheetTitle className="sr-only">Navigation Menu</SheetTitle>
                </SheetHeader>
                <div className="flex flex-col mt-4">
                  <img
                    src={logo}
                    alt="TDCP"
                    className="h-16 w-auto object-contain self-start mb-8"
                  />
                  <nav className="flex flex-col gap-1">
                    {[
                      ...topNavLinks,
                      ...mainNavLinks.map((l) => ({
                        label: l.label,
                        href: "#",
                      })),
                    ].map(({ label, href }) => (
                      <a
                        key={label}
                        href={href}
                        className="px-4 py-3 text-sm text-white/80 hover:text-white hover:bg-white/10 rounded-lg transition-all"
                      >
                        {label}
                      </a>
                    ))}
                  </nav>
                  <button className="mt-8 border border-white/40 text-white rounded-full px-6 py-2.5 text-sm font-medium hover:bg-white/10 transition-all flex items-center justify-center gap-2">
                    <FaPhone size={14} />
                    Helpline: 1421
                  </button>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>

        {/* ── Bottom Row ── */}
        <div>
          <div className="max-w-[1400px] mx-auto px-6 lg:px-10 h-[72px] flex items-center gap-4">
            {/* Logo */}
            <a href="#" className="flex-shrink-0">
              <img
                src={logo}
                alt="TDCP Resorts"
                className="h-14 w-14 object-contain"
              />
            </a>

            {/* Main nav — centered */}
            <nav className="hidden md:flex flex-1 items-center justify-center gap-7">
              {mainNavLinks.map(({ label, hasDropdown }) => (
                <a
                  key={label}
                  href="#"
                  className="flex items-center gap-1 text-sm font-medium text-white/85 hover:text-white transition-colors whitespace-nowrap group"
                >
                  {label}
                  {hasDropdown && (
                    <FaChevronDown
                      size={11}
                      className="text-white/50 transition-transform duration-200 group-hover:rotate-180 group-hover:text-white"
                    />
                  )}
                </a>
              ))}
            </nav>

            {/* Helpline */}
            <button className="hidden md:flex ml-auto items-center gap-2 border border-white/45 text-white rounded-full px-5 py-2 text-sm font-medium hover:bg-white/10 transition-all flex-shrink-0">
              <FaPhone size={13} />
              Helpline: 1421
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
