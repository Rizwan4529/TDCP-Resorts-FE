import { useState } from "react";
import { ArrowUp } from "lucide-react";
import { Typography } from "./Typography";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import logo from "@/assets/logo.png";
import {
  FaFacebook,
  FaInstagram,
  FaYoutube,
  FaTiktok,
  FaLinkedinIn,
} from "react-icons/fa6";

const socialLinks = [
  { key: "facebook", Icon: FaFacebook, href: "#", label: "Facebook" },
  { key: "instagram", Icon: FaInstagram, href: "#", label: "Instagram" },
  { key: "youtube", Icon: FaYoutube, href: "#", label: "YouTube" },
  { key: "tiktok", Icon: FaTiktok, href: "#", label: "TikTok" },
  { key: "linkedin", Icon: FaLinkedinIn, href: "#", label: "LinkedIn" },
];

const quickLinks = [
  { label: "Home", href: "#" },
  { label: "Profile", href: "#" },
  { label: "Leadership", href: "#" },
  { label: "Contact Us", href: "#" },
];

const thingsToDo = [
  { label: "Chairlift & Cable Car", href: "#" },
  { label: "SightSeeing", href: "#" },
  { label: "Boating Facilities", href: "#" },
  { label: "SoftWheel Train", href: "#" },
  { label: "Cholistan Desert Rally", href: "#" },
  { label: "Thal Desert Rally", href: "#" },
];

export default function Footer() {
  const [email, setEmail] = useState("");

  const scrollToTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

  return (
    <footer className="bg-[#2B2B2B] text-white relative">
      <div className="max-w-350 mx-auto px-6 lg:px-10 pt-14 pb-0">
        <div className="grid grid-cols-1 lg:grid-cols-[260px_1fr] gap-12 lg:gap-16">
          {/* Left: brand */}
          <div className="flex flex-col">
            <img
              src={logo}
              alt="TDCP"
              className="h-20 w-auto object-contain object-left mb-4 brightness-0 invert opacity-90"
            />
            <Typography
              variant="body-sm"
              className="text-white/70 leading-snug mb-6"
            >
              Tourism Development
              <br />
              Corporation of Punjab
            </Typography>
            <div className="flex gap-2.5">
              {socialLinks.map(({ key, Icon, href, label }) => (
                <a
                  key={key}
                  href={href}
                  aria-label={label}
                  className="w-9 h-9 rounded-full border border-white/30 flex items-center justify-center text-white hover:border-primary hover:bg-primary/20 transition-colors duration-200"
                >
                  <Icon size={15} />
                </a>
              ))}
            </div>
          </div>

          {/* Right: newsletter + columns */}
          <div>
            <Typography variant="h3" className="text-white mb-5">
              Subscribe to Newsletter
            </Typography>
            <div className="flex gap-3 mb-8">
              <Input
                type="email"
                placeholder="Your Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="flex-1 bg-transparent border-none text-white placeholder:text-white/35 focus-visible:ring-primary/50 focus-visible:border-primary/50 rounded-md h-11"
              />
              <Button className="bg-white text-primary hover:bg-white/90 font-medium px-7 h-11 rounded-full shrink-0">
                Subscribe
              </Button>
            </div>

            <div className="border-t border-white/10 mb-8" />

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 pb-14">
              {/* Quick Links */}
              <div>
                <Typography variant="h5" className="text-white mb-4">
                  Quick Links
                </Typography>
                <ul className="flex flex-col gap-2.5">
                  {quickLinks.map(({ label, href }) => (
                    <li key={label}>
                      <a
                        href={href}
                        className="text-sm text-white/55 hover:text-white transition-colors"
                      >
                        {label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Things to do */}
              <div>
                <Typography variant="h5" className="text-white mb-4">
                  Things to do
                </Typography>
                <ul className="flex flex-col gap-2.5">
                  {thingsToDo.map(({ label, href }) => (
                    <li key={label}>
                      <a
                        href={href}
                        className="text-sm text-white/55 hover:text-white transition-colors"
                      >
                        {label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Contact */}
              <div>
                <Typography variant="h5" className="text-white mb-4">
                  Contact
                </Typography>
                <div className="flex flex-col gap-1.5">
                  {[
                    "+92 (42) 111 111 042",
                    "68-Trade Center Block, Near Ayub Chowk,",
                    "Johar Town, Lahore",
                    "info@tdcp.gop.pk",
                  ].map((line) => (
                    <Typography
                      key={line}
                      variant="body-sm"
                      className="text-white/55"
                    >
                      {line}
                    </Typography>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-white/10 py-5 flex flex-col sm:flex-row items-center justify-between gap-3">
          <Typography variant="caption" className="text-white/40">
            Copyright &copy; 2025 TDCP. All Rights Reserved.
          </Typography>
          <Typography variant="caption" className="text-white/40">
            Designed by{" "}
            <span className="text-white/70 font-medium">
              Stash Technologies
            </span>
          </Typography>
        </div>
      </div>

      {/* Scroll to top */}
      <button
        onClick={scrollToTop}
        aria-label="Scroll to top"
        className="fixed bottom-6 right-6 z-50 w-11 h-11 rounded-full bg-primary flex items-center justify-center shadow-lg hover:bg-primary/90 transition-colors"
      >
        <ArrowUp size={18} className="text-white" />
      </button>
    </footer>
  );
}
