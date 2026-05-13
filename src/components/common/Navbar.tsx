import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { cn } from "@/lib/utils";
import {
  FaMagnifyingGlass,
  FaChevronDown,
  FaPhone,
  FaBars,
} from "react-icons/fa6";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import logo from "@/assets/logo.png";
import {
  FaFacebook,
  FaInstagram,
  FaLinkedinIn,
  FaTiktok,
  FaYoutube,
} from "react-icons/fa6";
import { resorts } from "@/data/resorts";

const NAV_SOLID = "#162C17";

const topNavLinks = [
  { label: "Home", href: "/" },
  { label: "Profile", href: "#" },
  { label: "Leadership", href: "/leadership" },
  { label: "Contact Us", href: "/contact" },
];

const socialLinks = [
  { Icon: FaFacebook, label: "Facebook", href: "#" },
  { Icon: FaInstagram, label: "Instagram", href: "#" },
  { Icon: FaYoutube, label: "YouTube", href: "#" },
  { Icon: FaTiktok, label: "TikTok", href: "#" },
  { Icon: FaLinkedinIn, label: "LinkedIn", href: "#" },
];

type ContentNamesListResponse = {
  success: boolean;
  type: string;
  results: {
    "attractions-by-destination"?: string[];
    "attractions-by-category"?: string[];
    "attractions-by-site"?: string[];
    "content-page"?: string[];
  };
};

type NavLinkItem = {
  title: string;
  path: string;
  external?: boolean;
};

type NavMultiColumn = {
  col: string;
  items: NavLinkItem[];
};

type NavItem = {
  title: string;
  path: string;
  children?: Array<NavLinkItem | NavMultiColumn>;
};

const toTitleCase = (value: string) =>
  value.replace(/-/g, " ").replace(/\b\w/g, (char) => char.toUpperCase());

const isMultiColumnChild = (
  child: NavLinkItem | NavMultiColumn,
): child is NavMultiColumn => "col" in child;

const NavActionLink = ({
  to,
  external,
  className,
  children,
  onClick,
}: {
  to: string;
  external?: boolean;
  className?: string;
  children: React.ReactNode;
  onClick?: () => void;
}) => {
  if (external || to.startsWith("http")) {
    return (
      <a
        href={to}
        target="_blank"
        rel="noopener noreferrer"
        className={className}
        onClick={onClick}
      >
        {children}
      </a>
    );
  }

  if (to === "#") {
    return (
      <a href={to} className={className} onClick={onClick}>
        {children}
      </a>
    );
  }

  return (
    <Link to={to} className={className} onClick={onClick}>
      {children}
    </Link>
  );
};

const Navbar = () => {
  const location = useLocation();
  const path = location.pathname;
  const [scrolled, setScrolled] = useState(false);
  const [namesList, setNamesList] = useState<
    ContentNamesListResponse["results"]
  >({});
  const [expandedMenu, setExpandedMenu] = useState<string | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const controller = new AbortController();

    const loadNamesList = async () => {
      try {
        const response = await fetch(
          "https://webapi.tdcp.gop.pk/api/content/names-list",
          {
            signal: controller.signal,
          },
        );
        const json = (await response.json()) as ContentNamesListResponse;
        if (json?.success && json?.results) {
          setNamesList(json.results);
        }
      } catch {
        setNamesList({});
      }
    };

    loadNamesList();

    return () => controller.abort();
  }, []);

  const today = new Date();
  const tomorrow = new Date(today);
  tomorrow.setDate(today.getDate() + 1);
  const checkInDate = today.toISOString().split("T")[0];
  const checkOutDate = tomorrow.toISOString().split("T")[0];

  const dynamicNavLinks: NavItem[] = [
    {
      title: "Top Regions",
      path: "#",
      children: [
        {
          col: "By Districts",
          items: [
            ...(namesList["attractions-by-destination"]
              ?.slice(0, 5)
              .map((name) => ({
                title: toTitleCase(name),
                path: `/districts/${name}`,
              })) || []),
            {
              title: "Explore All",
              path: "/explore-districts",
            },
          ],
        },
        {
          col: "By Interests",
          items: [
            ...(namesList["attractions-by-category"]
              ?.slice(0, 5)
              .map((name) => ({
                title: toTitleCase(name),
                path: `/attractions/${name}`,
              })) || []),
            {
              title: "Explore All",
              path: "/top-destinations",
            },
          ],
        },
      ],
    },
    {
      title: "Book Online",
      path: "#",
      children: [
        {
          title: "Chairlift & Cable Car",
          path: "https://chairlift.tdcp.gop.pk",
          external: true,
        },
        {
          title: "Sightseeing",
          path: "https://sightseeing.tdcp.gop.pk",
          external: true,
        },
        {
          title: "Boating Facilities",
          path: "https://boating.tdcp.gop.pk",
          external: true,
        },
        {
          title: "SoftWheel Train",
          path: "https://softwheel.tdcp.gop.pk",
          external: true,
        },
        { title: "Fleet Transportation", path: "/fleet" },
      ],
    },
    {
      title: "Plan A Trip",
      path: "/tours",
    },
    {
      title: "TDCP Resorts",
      path: "#",
      children: [
        ...resorts.slice(0, 5).map((resort) => ({
          title: resort.name,
          path: `https://resorts.tdcp.gop.pk/hoteldetail?AccommodationId=${resort.id}&checkIn=${checkInDate}&checkOut=${checkOutDate}`,
          external: true,
        })),
        {
          title: "Explore All",
          path: "https://resorts.tdcp.gop.pk",
          external: true,
        },
      ],
    },
    {
      title: "News & Events",
      path: "#",
      children: [
        {
          title: "Cholistan Desert Rally",
          path: "https://cdr.tdcp.gop.pk",
          external: true,
        },
        {
          title: "Thal Desert Rally",
          path: "https://thalrally.tdcp.gop.pk",
          external: true,
        },
        { title: "Explore All News & Events", path: "/events" },
      ],
    },
  ];

  const isActive = (href: string) => href !== "#" && href === path;

  return (
    <header
      className="fixed top-0 left-0 right-0 z-50"
      style={{ fontFamily: "Poppins, sans-serif" }}
    >
      <div
        className={cn(
          "absolute inset-0 pointer-events-none transition-opacity duration-500",
          scrolled ? "opacity-0" : "opacity-100",
        )}
        style={{
          background: `linear-gradient(to bottom, ${NAV_SOLID} 0%, rgba(22,44,23,0) 100%)`,
        }}
      />
      <div
        className={cn(
          "absolute inset-0 pointer-events-none transition-opacity duration-500",
          scrolled ? "opacity-100" : "opacity-0",
        )}
        style={{ background: NAV_SOLID }}
      />

      <div className="relative z-10">
        <div className="border-b border-white/15 py-2">
          <div className="max-w-[1400px] mx-auto px-6 lg:px-10 h-10 flex items-center justify-between">
            <nav className="hidden md:flex items-center gap-10">
              {topNavLinks.map(({ label, href }) => (
                <NavActionLink
                  key={label}
                  to={href}
                  className={cn(
                    "text-[16px] font-light tracking-wide transition-colors",
                    isActive(href)
                      ? "text-primary"
                      : "text-white hover:text-white",
                  )}
                >
                  {label}
                </NavActionLink>
              ))}
            </nav>

            <div className="hidden md:flex items-center gap-4 ml-auto">
              <div className="flex items-center gap-2.5">
                {socialLinks.map(({ Icon, label, href }) => (
                  <a
                    key={label}
                    href={href}
                    aria-label={label}
                    className="w-7 h-7 rounded-full border border-white flex items-center justify-center text-white hover:text-white hover:border-white transition-all"
                  >
                    <Icon size={15} />
                  </a>
                ))}
              </div>

              <div className="relative flex items-center">
                <FaMagnifyingGlass
                  size={15}
                  className="absolute left-3 text-white pointer-events-none"
                />
                <input
                  type="text"
                  placeholder="Search..."
                  className="bg-white/10 border border-white text-white placeholder:text-white text-[16px] rounded-full pl-8 pr-4 py-1.5 w-52 focus:outline-none focus:border-white focus:bg-white/15 transition-all"
                />
              </div>
            </div>

            <Sheet>
              <SheetTrigger asChild>
                <button
                  className="md:hidden text-white p-1.5 ml-auto"
                  aria-label="Open navigation"
                >
                  <FaBars size={24} />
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
                    {topNavLinks.map(({ label, href }) => (
                      <NavActionLink
                        key={label}
                        to={href}
                        className="px-4 py-3 text-[18px] text-white hover:text-white hover:bg-white/10 rounded-lg transition-all"
                      >
                        {label}
                      </NavActionLink>
                    ))}

                    {dynamicNavLinks.map((link) => (
                      <div key={link.title}>
                        {link.children && link.children.length > 0 ? (
                          <>
                            <button
                              onClick={() =>
                                setExpandedMenu((prev) =>
                                  prev === link.title ? null : link.title,
                                )
                              }
                              className="w-full px-4 py-3 text-[18px] text-white hover:text-white hover:bg-white/10 rounded-lg transition-all flex items-center justify-between"
                            >
                              {link.title}
                              <span>
                                {expandedMenu === link.title ? "-" : "+"}
                              </span>
                            </button>
                            {expandedMenu === link.title && (
                              <div className="ml-5 mt-1 mb-2 space-y-2">
                                {link.children.map((child) =>
                                  isMultiColumnChild(child) ? (
                                    <div key={child.col} className="space-y-1">
                                      <div className="text-[16px] text-primary font-light">
                                        {child.col}
                                      </div>
                                      {child.items.map((item) => (
                                        <NavActionLink
                                          key={item.path + item.title}
                                          to={item.path}
                                          external={item.external}
                                          className="block py-1.5 text-[18px] text-white hover:text-white"
                                        >
                                          {item.title}
                                        </NavActionLink>
                                      ))}
                                    </div>
                                  ) : (
                                    <NavActionLink
                                      key={child.path + child.title}
                                      to={child.path}
                                      external={child.external}
                                      className="block py-1.5 text-[18px] text-white hover:text-white"
                                    >
                                      {child.title}
                                    </NavActionLink>
                                  ),
                                )}
                              </div>
                            )}
                          </>
                        ) : (
                          <NavActionLink
                            to={link.path}
                            className="px-4 py-3 text-[18px] text-white hover:text-white hover:bg-white/10 rounded-lg transition-all block"
                          >
                            {link.title}
                          </NavActionLink>
                        )}
                      </div>
                    ))}
                  </nav>

                  <button className="mt-8 border border-white/40 text-white rounded-full px-6 py-2.5 text-[18px] font-light hover:bg-white/10 transition-all flex items-center justify-center gap-2">
                    <FaPhone size={18} />
                    Helpline: 1421
                  </button>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>

        <div>
          <div className="max-w-[1400px] mx-auto px-6 lg:px-10 h-[72px] flex items-center gap-4">
            <Link to="/" className="flex-shrink-0">
              <img
                src={logo}
                alt="TDCP Resorts"
                className="h-14 w-14 object-contain"
              />
            </Link>

            <nav className="hidden md:flex flex-1 items-center justify-center gap-7">
              {dynamicNavLinks.map((link) => (
                <div key={link.title} className="relative group">
                  <NavActionLink
                    to={link.path}
                    className={cn(
                      "flex items-center gap-1 text-[18px] font-light transition-colors whitespace-nowrap",
                      isActive(link.path)
                        ? "text-primary"
                        : "text-white hover:text-white",
                    )}
                  >
                    {link.title}
                    {link.children && link.children.length > 0 && (
                      <FaChevronDown
                        size={15}
                        className="text-white transition-transform duration-200 group-hover:rotate-180 group-hover:text-white"
                      />
                    )}
                  </NavActionLink>

                  {link.children && link.children.length > 0 && (
                    <ul
                      className={cn(
                        "absolute left-0 top-full mt-2 min-w-[220px] shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 p-2 rounded-md",
                        scrolled
                          ? "bg-[#162C17] text-white"
                          : "bg-white text-black",
                      )}
                    >
                      {isMultiColumnChild(link.children[0]) ? (
                        <li className="flex">
                          {(link.children as NavMultiColumn[]).map(
                            (group, index) => (
                              <div
                                key={group.col}
                                className="flex items-stretch"
                              >
                                <div className="flex flex-col gap-2 min-w-[180px]">
                                  <h4 className="font-light text-[16px] px-2 pt-2">
                                    {group.col}
                                  </h4>
                                  <ul className="flex flex-col gap-1">
                                    {group.items.map((item) => (
                                      <li key={item.path + item.title}>
                                        <NavActionLink
                                          to={item.path}
                                          external={item.external}
                                          className="block whitespace-nowrap text-[18px] hover:text-primary transition-colors duration-200 p-2"
                                        >
                                          {item.title}
                                        </NavActionLink>
                                      </li>
                                    ))}
                                  </ul>
                                </div>
                                {index !==
                                  (link.children as NavMultiColumn[]).length -
                                    1 && (
                                  <div
                                    className={cn(
                                      "w-px mx-5 h-[90%] my-auto",
                                      scrolled ? "bg-white/30" : "bg-black/20",
                                    )}
                                  />
                                )}
                              </div>
                            ),
                          )}
                        </li>
                      ) : (
                        (link.children as NavLinkItem[]).map((child) => (
                          <li key={child.path + child.title}>
                            <NavActionLink
                              to={child.path}
                              external={child.external}
                              className="block whitespace-nowrap p-2 text-[18px] hover:text-primary transition-colors duration-200"
                            >
                              {child.title}
                            </NavActionLink>
                          </li>
                        ))
                      )}
                    </ul>
                  )}
                </div>
              ))}
            </nav>

            <button className="hidden md:flex ml-auto items-center gap-2 border border-white text-white rounded-full px-5 py-2 text-[18px] font-light hover:bg-white/10 transition-all flex-shrink-0">
              <FaPhone size={17} />
              Helpline: 1421
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
