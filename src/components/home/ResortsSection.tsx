import { useState } from "react";
import {
  FaLocationDot,
  FaWifi,
  FaTv,
  FaWind,
  FaWandMagicSparkles,
  FaStar,
  FaChevronLeft,
  FaChevronRight,
  FaArrowRight,
} from "react-icons/fa6";
import { Typography } from "@/components/common/Typography";
import { Button } from "@/components/ui/button";
import { resorts, type Resort } from "@/data/resorts";

const amenities = [
  { icon: FaWifi, label: "Free WiFi" },
  { icon: FaTv, label: "TV" },
  { icon: FaWind, label: "Air Conditioner" },
  { icon: FaWandMagicSparkles, label: "House keeping" },
];

function StarRating({ rating }: { rating: number }) {
  const full = Math.floor(rating);
  const partial = rating - full;

  return (
    <div className="flex items-center gap-0.5">
      {Array.from({ length: 5 }).map((_, i) => {
        if (i < full) {
          return (
            <FaStar key={i} size={13} className="fill-amber-400 text-amber-400" />
          );
        }
        if (i === full && partial > 0) {
          return (
            <div key={i} className="relative">
              <FaStar size={13} className="text-amber-400/30 fill-amber-400/30" />
              <div
                className="absolute inset-0 overflow-hidden"
                style={{ width: `${partial * 100}%` }}
              >
                <FaStar size={13} className="fill-amber-400 text-amber-400" />
              </div>
            </div>
          );
        }
        return (
          <FaStar key={i} size={13} className="text-amber-400/30 fill-amber-400/30" />
        );
      })}
    </div>
  );
}

function ImageSlider({ images, name }: { images: string[]; name: string }) {
  const [current, setCurrent] = useState(0);

  const prev = () => setCurrent((c) => (c - 1 + images.length) % images.length);
  const next = () => setCurrent((c) => (c + 1) % images.length);

  return (
    <div className="relative w-[260px] shrink-0 h-full overflow-hidden rounded-xl bg-muted">
      <img
        src={images[current]}
        alt={name}
        className="w-full h-full object-cover"
      />

      {/* Slide dots */}
      <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-1.5 z-10">
        {images.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrent(i)}
            aria-label={`View image ${i + 1}`}
            className={`h-1.5 rounded-full transition-all duration-300 ${
              i === current ? "w-4 bg-white" : "w-1.5 bg-white/60 hover:bg-white/80"
            }`}
          />
        ))}
      </div>

      <button
        onClick={prev}
        aria-label="Previous image"
        className="absolute left-2.5 top-1/2 -translate-y-1/2 z-10 w-8 h-8 rounded-full bg-white flex items-center justify-center shadow-md hover:bg-white/90 transition-colors"
      >
        <FaChevronLeft size={14} className="text-foreground" />
      </button>
      <button
        onClick={next}
        aria-label="Next image"
        className="absolute right-2.5 top-1/2 -translate-y-1/2 z-10 w-8 h-8 rounded-full bg-white flex items-center justify-center shadow-md hover:bg-white/90 transition-colors"
      >
        <FaChevronRight size={14} className="text-foreground" />
      </button>
    </div>
  );
}

function ResortCard({ resort }: { resort: Resort }) {
  return (
    <div className="flex p-4 bg-card border border-border rounded-2xl overflow-hidden hover:shadow-xl hover:shadow-black/8 transition-all duration-300 hover:-translate-y-0.5 min-h-[300px]">
      <ImageSlider images={resort.images} name={resort.name} />

      <div className="flex flex-col flex-1 px-6 py-5 min-w-0">
        <Typography variant="resort-name" className="mb-2 leading-tight">
          {resort.name}
        </Typography>

        <div className="flex items-center gap-2 mb-2">
          <StarRating rating={resort.rating} />
          <Typography variant="body-sm" color="muted">
            <span className="font-semibold text-foreground">{resort.rating}</span>{" "}
            ({resort.reviews} reviews)
          </Typography>
        </div>

        <div className="flex items-center gap-1.5 mb-2">
          <FaLocationDot size={13} className="text-primary shrink-0" />
          <Typography variant="body-sm" color="muted">
            {resort.location}
          </Typography>
        </div>

        <Typography
          variant="body-sm"
          color="muted"
          className="mb-4 line-clamp-2 leading-relaxed"
        >
          {resort.description}
        </Typography>

        <div className="grid grid-cols-2 gap-x-8 gap-y-2 mb-4">
          {amenities.map(({ icon: Icon, label }) => (
            <div key={label} className="flex items-center gap-2">
              <Icon size={14} className="text-primary shrink-0" />
              <Typography variant="body-sm" color="muted">
                {label}
              </Typography>
            </div>
          ))}
        </div>

        <div className="flex items-end justify-between mt-auto">
          <div>
            <Typography variant="caption" color="muted" className="block mb-0.5">
              Starting From
            </Typography>
            <div className="flex items-baseline gap-0.5">
              <span className="font-heading text-xl font-bold text-foreground">
                Rs. {resort.price.toLocaleString()}
              </span>
              <Typography variant="body-sm" color="muted">
                /Night
              </Typography>
            </div>
          </div>
          <Button
            className="bg-primary hover:bg-primary/90 text-white rounded-full px-7 py-2.5 text-sm font-medium h-auto"
            onClick={() => {
              const url = `${window.location.origin}/resort/${resort.slug}`;
              window.open(url, "_blank", "noopener,noreferrer");
            }}
          >
            Explore Now
          </Button>
        </div>
      </div>
    </div>
  );
}

export function ResortsSection() {
  return (
    <section className="py-24 lg:py-32 bg-muted/30">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-10">
        <div className="flex flex-col items-center text-center mb-14">
          <Typography variant="section-title" className="mb-4">
            Discover Most Popular Resorts
          </Typography>
          <Typography
            variant="section-description"
            color="muted"
            className="max-w-xl"
          >
            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
            eiusod tempor incididunt ut labore et dolore magna aliqua. Ut enim
            ad minim veniam
          </Typography>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          {resorts.map((resort) => (
            <ResortCard key={resort.id} resort={resort} />
          ))}
        </div>

        <div className="flex justify-center mt-10">
          <a
            href="#"
            className="flex items-center gap-2 text-primary font-medium hover:gap-3 transition-all duration-300 group text-sm"
          >
            <span>View All Resorts</span>
            <FaArrowRight
              size={14}
              className="transition-transform group-hover:translate-x-1"
            />
          </a>
        </div>
      </div>
    </section>
  );
}
