import { Typography } from "@/components/common/Typography";
import exploreLeft1 from "@/assets/images/home/explore-left-1.png";
import exploreLeft2 from "@/assets/images/home/explore-left-2.png";
import exploreRight from "@/assets/images/home/explore-right.png";
import ApproveIcon from "@/assets/icons/approve-icon.png";
import CoinIcon from "@/assets/icons/coin-icon.png";
import {
  FaFacebook,
  FaInstagram,
  FaXTwitter,
  FaLinkedinIn,
} from "react-icons/fa6";

const socialLinks = [
  { key: "facebook", Icon: FaFacebook, label: "Facebook", href: "#" },
  { key: "instagram", Icon: FaInstagram, label: "Instagram", href: "#" },
  { key: "twitter", Icon: FaXTwitter, label: "Twitter / X", href: "#" },
  { key: "linkedin", Icon: FaLinkedinIn, label: "LinkedIn", href: "#" },
];

export function ExploreSection() {
  return (
    <section className="bg-white py-16 lg:py-24 overflow-hidden">
      <div className="max-w-350 mx-auto px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
          {/* Left: overlapping images */}
          <div className="relative w-full col-span-4">
            <div className=" rounded-2xl w-[427px] h-[489px] shadow-xl z-10">
              <img
                src={exploreLeft1}
                alt="TDCP explore"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="absolute w-[301px] h-[251px] -bottom-20 -left-20 rounded-2xl overflow-hidden shadow-xl z-20">
              <img
                src={exploreLeft2}
                alt="TDCP explore"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          {/* Center: content */}
          <div className="flex flex-col gap-5 col-span-4">
            <Typography variant="section-title">
              Ready to Explore the
              <br />
              Heart of Punjab?
            </Typography>

            <Typography
              variant="section-description"
              color="muted"
              className="max-w-sm"
            >
              Climb aboard our open-top bus and experience the beauty, history,
              and culture of Punjab&apos;s iconic cities
            </Typography>

            {/* Info blocks */}
            <div className="flex flex-col gap-5 mt-2">
              <div className="flex items-start gap-4">
                <div className="w-16 h-16 bg-[#EFF7F1] rounded-full  flex items-center justify-center shrink-0">
                  <div className="w-12 h-12 bg-[#E1F0E4] rounded-full  flex items-center justify-center">
                    <img
                      src={ApproveIcon}
                      alt="Approve"
                      className="w-10 h-10 object-contain"
                    />
                  </div>
                </div>
                <div>
                  <Typography variant="h5" className="mb-1">
                    Contact Us
                  </Typography>
                  <Typography variant="body-sm" color="muted">
                    051 3357066
                  </Typography>
                  <Typography variant="body-sm" color="muted">
                    Email: support@gmail.com
                  </Typography>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-16 h-16 bg-[#EFF7F1] rounded-full  flex items-center justify-center shrink-0">
                  <div className="w-12 h-12 bg-[#E1F0E4] rounded-full  flex items-center justify-center">
                    <img
                      src={CoinIcon}
                      alt="Coin"
                      className="w-10 h-10 object-contain"
                    />
                  </div>
                </div>
                <div>
                  <Typography variant="h5" className="mb-1">
                    Office Address
                  </Typography>
                  <Typography variant="body-sm" color="muted">
                    68, Trade Centre Commercial Area,
                  </Typography>
                  <Typography variant="body-sm" color="muted">
                    Block M.A Johar Town, Lahore, Punjab
                  </Typography>
                </div>
              </div>
            </div>

            {/* Social links */}
            <div className="flex items-start gap-4">
              <div className="w-16 h-16"></div>
              <div className="flex items-center  gap-3 mt-1">
                {socialLinks.map(({ key, Icon, label, href }) => (
                  <a
                    key={key}
                    href={href}
                    aria-label={label}
                    className="w-10 h-10 rounded-full border border-border flex items-center justify-center text-foreground hover:border-primary hover:text-primary hover:bg-primary/5 transition-colors"
                  >
                    <Icon size={15} />
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Right: circle + overflowing image */}
          <div className="relative col-span-4 flex items-end justify-center h-[420px] lg:h-[480px]">
            <div
              className="absolute -bottom-5 -left-2  rounded-full"
              style={{
                width: "400px",
                height: "400px",
                backgroundColor: "#EFF4EF",
              }}
            />
            <img
              src={exploreRight}
              alt="Explore Punjab"
              className="relative z-10 h-[627px] lg:h-[557px] w-auto object-contain object-bottom"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
