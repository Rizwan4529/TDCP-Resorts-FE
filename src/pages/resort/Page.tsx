import { useEffect, useMemo, useRef, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import {
  FaLocationDot,
  FaChevronLeft,
  FaChevronRight,
  FaXmark,
} from "react-icons/fa6";
import { Typography } from "@/components/common/Typography";
import {
  resorts,
  type Offering,
  type Attraction,
  type Activity,
  type Room,
  type RoomAmenityKey,
} from "@/data/resorts";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  type CarouselApi,
} from "@/components/ui/carousel";
import {
  AirVent,
  Bell,
  MapPinned,
  MapPin,
  Mountain,
  Tv,
  Utensils,
  Wifi,
} from "lucide-react";

// ─── Image Lightbox ──────────────────────────────────────────────────────────

function ImageLightbox({
  images,
  startIndex,
  onClose,
}: {
  images: string[];
  startIndex: number;
  onClose: () => void;
}) {
  const [current, setCurrent] = useState(startIndex);
  const prev = () => setCurrent((c) => (c - 1 + images.length) % images.length);
  const next = () => setCurrent((c) => (c + 1) % images.length);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowLeft") prev();
    if (e.key === "ArrowRight") next();
    if (e.key === "Escape") onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center"
      onClick={onClose}
      onKeyDown={handleKeyDown}
      tabIndex={0}
      role="dialog"
      aria-modal="true"
    >
      <button
        onClick={onClose}
        className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-colors"
        aria-label="Close"
      >
        <FaXmark size={18} />
      </button>
      <div className="absolute top-4 left-1/2 -translate-x-1/2 text-white/70 text-sm">
        {current + 1} / {images.length}
      </div>
      <button
        onClick={(e) => {
          e.stopPropagation();
          prev();
        }}
        className="absolute left-4 z-10 w-12 h-12 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-colors"
        aria-label="Previous"
      >
        <FaChevronLeft size={18} />
      </button>
      <div
        className="relative max-w-5xl max-h-[85vh] w-full px-20"
        onClick={(e) => e.stopPropagation()}
      >
        <img
          src={images[current]}
          alt={`Photo ${current + 1}`}
          className="w-full h-full max-h-[85vh] object-contain rounded-lg"
        />
      </div>
      <button
        onClick={(e) => {
          e.stopPropagation();
          next();
        }}
        className="absolute right-4 z-10 w-12 h-12 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-colors"
        aria-label="Next"
      >
        <FaChevronRight size={18} />
      </button>
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
        {images.map((img, i) => (
          <button
            key={i}
            onClick={(e) => {
              e.stopPropagation();
              setCurrent(i);
            }}
            aria-label={`View photo ${i + 1}`}
            className={`w-12 h-9 rounded overflow-hidden border-2 transition-all ${
              i === current
                ? "border-white opacity-100"
                : "border-transparent opacity-50 hover:opacity-75"
            }`}
          >
            <img src={img} alt="" className="w-full h-full object-cover" />
          </button>
        ))}
      </div>
    </div>
  );
}

// ─── Image Gallery ───────────────────────────────────────────────────────────

function ImageGallery({
  images,
  resortName,
}: {
  images: string[];
  resortName: string;
}) {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const displayImages = images.slice(0, 5);

  return (
    <>
      <div className="grid grid-cols-4 grid-rows-2 gap-2 h-[440px] rounded-2xl overflow-hidden">
        <div
          className="col-span-2 row-span-2 cursor-pointer overflow-hidden"
          onClick={() => setLightboxIndex(0)}
        >
          <img
            src={displayImages[0]}
            alt={resortName}
            className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
          />
        </div>
        {displayImages.slice(1, 5).map((img, i) => (
          <div
            key={i}
            className="relative cursor-pointer overflow-hidden"
            onClick={() => setLightboxIndex(i + 1)}
          >
            <img
              src={img}
              alt={`${resortName} ${i + 2}`}
              className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
            />
            {i === 3 && (
              <div className="absolute bottom-3 right-3">
                <span className="bg-white text-foreground text-xs font-medium px-3 py-1.5 rounded-full shadow-md">
                  View all photos
                </span>
              </div>
            )}
          </div>
        ))}
      </div>
      {lightboxIndex !== null && (
        <ImageLightbox
          images={images}
          startIndex={lightboxIndex}
          onClose={() => setLightboxIndex(null)}
        />
      )}
    </>
  );
}

// ─── Offerings ───────────────────────────────────────────────────────────────

function OfferingCard({ offering }: { offering: Offering }) {
  return (
    <div className="relative pb-10">
      <div className="rounded-3xl overflow-hidden h-[280px]">
        <img
          src={offering.image}
          alt={offering.name}
          className="w-full h-full object-cover"
        />
      </div>
      <div className="absolute bottom-0 left-3 right-3 bg-white rounded-2xl shadow-[0_4px_24px_rgba(0,0,0,0.10)] px-5 py-4 text-center">
        <Typography
          variant="h5"
          className="mb-1.5 font-heading font-normal text-[1.15rem]"
        >
          {offering.name}
        </Typography>
        <Typography
          variant="body-sm"
          color="muted"
          className="leading-snug text-[0.8rem]"
        >
          {offering.description}
        </Typography>
      </div>
    </div>
  );
}

function OfferingsSection({ offerings }: { offerings: Offering[] }) {
  return (
    <section className="mt-12 pb-10 border-b border-border">
      <div className="flex items-center gap-4 mb-8">
        <Typography variant="h3" className="font-heading font-normal shrink-0">
          What This Place Offers
        </Typography>
        <div className="flex-1 h-px bg-border" />
      </div>
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-5">
        {offerings.map((offering, i) => (
          <OfferingCard key={i} offering={offering} />
        ))}
      </div>
    </section>
  );
}

// ─── Nearby Attractions Carousel ─────────────────────────────────────────────

function NearbyAttractionsSection({
  attractions,
}: {
  attractions: Attraction[];
}) {
  const [api, setApi] = useState<CarouselApi | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  // We render in a rotated order so that "the item behind the active card"
  // (the slide visually to the left) becomes the next active when clicking the right arrow,
  // matching the UX in your provided screenshots.
  const orderedAttractions = useMemo(() => {
    if (!attractions.length) return [];
    // Start with last item so there are always items "behind" the initial active.
    return [attractions[attractions.length - 1], ...attractions.slice(0, -1)];
  }, [attractions]);

  const hasInitializedRef = useRef(false);

  useEffect(() => {
    if (!api) return;

    const onSelect = () => setActiveIndex(api.selectedScrollSnap());
    onSelect();
    api.on("select", onSelect);
    api.on("reInit", onSelect);

    return () => {
      api.off("select", onSelect);
      api.off("reInit", onSelect);
    };
  }, [api]);

  useEffect(() => {
    if (!api) return;
    if (hasInitializedRef.current) return;
    if (!orderedAttractions.length) return;

    hasInitializedRef.current = true;
    // If all cards fit (e.g. 6 or fewer on wide screens), Embla keeps snap 0 selected.
    // Force the active card to be the last one so it always appears at the end.
    api.scrollTo(orderedAttractions.length - 1, true);
  }, [api, orderedAttractions.length]);

  const goPrev = () => {
    // Right-arrow should bring the "behind" item (left neighbor) into active state.
    api?.scrollPrev();
  };

  const goNext = () => {
    api?.scrollNext();
  };

  return (
    <section className="mt-12">
      {/* Header row */}
      <div className="flex z-20 items-center justify-between mb-8 w-[50%]">
        <Typography variant="h3" className="font-heading z-20 font-normal">
          Nearby Attractions
        </Typography>
        <div className="flex z-20 items-center gap-2">
          <button
            type="button"
            onClick={goNext}
            className="w-10 h-10 rounded-full border border-border bg-white hover:border-primary hover:text-primary text-foreground flex items-center justify-center transition-colors"
            aria-label="Previous attraction"
          >
            <FaChevronLeft size={13} />
          </button>
          <button
            type="button"
            onClick={goPrev}
            className="w-10 h-10 rounded-full bg-primary text-white hover:bg-primary/90 flex items-center justify-center transition-colors"
            aria-label="Next attraction"
          >
            <FaChevronRight size={13} />
          </button>
        </div>
      </div>

      {/* Carousel */}
      <div className="relative -top-20 z-10 h-fit">
        <Carousel
          setApi={setApi}
          opts={{
            loop: true,
            align: "end",
            skipSnaps: false,
            duration: 28,
          }}
          className="w-full"
        >
          <CarouselContent className="-ml-5 items-end">
            {orderedAttractions.map((attraction, i) => {
              const isActive = i === activeIndex;
              return (
                <CarouselItem
                  key={`${attraction.name}-${i}`}
                  className="pl-5 z-10 basis-[176px] md:basis-[200px] lg:basis-[220px]"
                >
                  <div className="h-[340px] flex flex-col justify-end">
                    {isActive ? (
                      <div className="rounded-2xl overflow-hidden relative h-[340px] w-[300px] max-w-full">
                        <img
                          src={attraction.image}
                          alt={attraction.name}
                          className="absolute inset-0 w-full h-full object-cover"
                        />
                        <div className="absolute inset-0 bg-linear-to-t from-black/80 via-black/25 to-transparent" />
                        <div className="absolute bottom-0 left-0 right-0 p-5">
                          <Typography
                            variant="h4"
                            color="white"
                            className="font-heading font-normal text-[1.3rem] leading-snug mb-1.5"
                          >
                            {attraction.name}
                          </Typography>
                          <Typography
                            variant="body-sm"
                            color="white"
                            className="text-[0.78rem] leading-relaxed opacity-90 line-clamp-3"
                          >
                            {attraction.description}
                          </Typography>
                        </div>
                      </div>
                    ) : (
                      <button
                        type="button"
                        className="text-left cursor-pointer group w-full"
                        onClick={() => api?.scrollTo(i)}
                      >
                        <div className="rounded-xl overflow-hidden mb-3 h-[176px]">
                          <img
                            src={attraction.image}
                            alt={attraction.name}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                          />
                        </div>
                        <Typography
                          variant="h5"
                          className="font-heading font-normal text-[1rem] leading-snug mb-1"
                        >
                          {attraction.name}
                        </Typography>
                        <Typography
                          variant="body-sm"
                          color="muted"
                          className="text-[0.78rem] leading-snug line-clamp-2"
                        >
                          {attraction.description}
                        </Typography>
                      </button>
                    )}
                  </div>
                </CarouselItem>
              );
            })}
          </CarouselContent>
        </Carousel>
      </div>
    </section>
  );
}

// ─── Activities ───────────────────────────────────────────────────────────────

function ActivityIcon({ icon }: { icon: Activity["icon"] }) {
  const className = "h-5 w-5 text-primary";
  switch (icon) {
    case "utensils":
      return <Utensils className={className} />;
    case "room-service":
      return <Bell className={className} />;
    case "mountain":
      return <Mountain className={className} />;
    case "map":
      return <MapPinned className={className} />;
    default:
      return null;
  }
}

function ActivitiesSection({ activities }: { activities: Activity[] }) {
  if (!activities?.length) return null;

  return (
    <section className="mt-12 pb-10 border-b border-border">
      <Typography variant="h3" className="font-heading font-normal mb-8">
        Activites That Can Be Performed
      </Typography>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-10 gap-y-10">
        {activities.map((activity, idx) => (
          <div key={`${activity.title}-${idx}`} className="text-center">
            <div className="mx-auto mb-4 h-12 w-12 rounded-full bg-primary/15 flex items-center justify-center">
              <ActivityIcon icon={activity.icon} />
            </div>

            <Typography variant="h5" className="font-heading font-normal mb-2">
              {activity.title}
            </Typography>

            <Typography
              variant="body-sm"
              color="muted"
              className="leading-relaxed max-w-[260px] mx-auto"
            >
              {activity.description}
            </Typography>
          </div>
        ))}
      </div>
    </section>
  );
}

// ─── Rooms (Where You'll Sleep) ───────────────────────────────────────────────

function AmenityIcon({ amenity }: { amenity: RoomAmenityKey }) {
  const className = "h-3.5 w-3.5 text-primary";
  switch (amenity) {
    case "wifi":
      return <Wifi className={className} />;
    case "housekeeping":
      return <Bell className={className} />;
    case "ac":
      return <AirVent className={className} />;
    case "tv":
      return <Tv className={className} />;
    default:
      return null;
  }
}

const amenityLabel: Record<RoomAmenityKey, string> = {
  wifi: "Free WIFI",
  housekeeping: "House keeping",
  ac: "Air Conditioner",
  tv: "TV",
};

function RoomsSection({ rooms }: { rooms: Room[] }) {
  const [api, setApi] = useState<CarouselApi | null>(null);

  if (!rooms?.length) return null;

  const prev = () => api?.scrollPrev();
  const next = () => api?.scrollNext();

  return (
    <section className="mt-12 pb-10 border-b border-border">
      <div className="flex items-center justify-between mb-8">
        <Typography variant="h3" className="font-heading font-normal">
          Where You’ll Sleep
        </Typography>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={prev}
            className="w-10 h-10 rounded-full border border-border bg-white hover:border-primary hover:text-primary text-foreground flex items-center justify-center transition-colors"
            aria-label="Previous room"
          >
            <FaChevronLeft size={13} />
          </button>
          <button
            type="button"
            onClick={next}
            className="w-10 h-10 rounded-full bg-primary text-white hover:bg-primary/90 flex items-center justify-center transition-colors"
            aria-label="Next room"
          >
            <FaChevronRight size={13} />
          </button>
        </div>
      </div>

      <Carousel
        setApi={setApi}
        opts={{
          loop: true,
          align: "start",
          skipSnaps: false,
          duration: 28,
        }}
        className="w-full"
      >
        <CarouselContent className="-ml-6">
          {rooms.map((room, i) => (
            <CarouselItem key={`${room.name}-${i}`} className="pl-6 basis-1/2">
              <div className="bg-white rounded-2xl border border-border shadow-[0_6px_22px_rgba(0,0,0,0.06)] overflow-hidden">
                <div className="grid grid-cols-[200px_1fr] gap-0">
                  <div className="relative h-[190px]">
                    {room.badge ? (
                      <span className="absolute top-3 left-3 z-10 bg-white/90 text-foreground text-[11px] px-3 py-1.5 rounded-full shadow-sm">
                        {room.badge}
                      </span>
                    ) : null}
                    <img
                      src={room.image}
                      alt={room.name}
                      className="absolute inset-0 w-full h-full object-cover"
                    />
                  </div>

                  <div className="p-5 flex flex-col">
                    <Typography
                      variant="h4"
                      className="font-heading font-normal text-[1.25rem] mb-2"
                    >
                      {room.name}
                    </Typography>

                    <div className="flex flex-wrap items-center gap-x-5 gap-y-1 mb-3">
                      {room.amenities.map((a) => (
                        <div
                          key={a}
                          className="flex items-center gap-2 text-[11px] text-muted-foreground"
                        >
                          <AmenityIcon amenity={a} />
                          <span>{amenityLabel[a]}</span>
                        </div>
                      ))}
                    </div>

                    <Typography
                      variant="body-sm"
                      color="muted"
                      className="text-[0.8rem] leading-relaxed mb-5 line-clamp-3"
                    >
                      {room.description}
                    </Typography>

                    <div className="mt-auto flex items-center justify-between gap-4">
                      <div className="flex items-baseline gap-1">
                        <span className="font-heading text-[1.1rem] font-semibold text-foreground">
                          Rs. {room.price.toLocaleString()}
                        </span>
                        <span className="text-[11px] text-muted-foreground">
                          /Night
                        </span>
                      </div>

                      <button
                        type="button"
                        className="bg-primary text-white rounded-full px-6 py-2.5 text-sm font-medium hover:bg-primary/90 transition-colors"
                      >
                        Book Now
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>
      </Carousel>
    </section>
  );
}

// ─── Map (Where You'll Be) ────────────────────────────────────────────────────

function MapSection({
  resortName,
  mapQuery,
}: {
  resortName: string;
  mapQuery?: string;
}) {
  const apiKey = import.meta.env.VITE_GOOGLE_MAPS_API_KEY as string | undefined;
  const mapElRef = useRef<HTMLDivElement | null>(null);
  const [mapsReady, setMapsReady] = useState(false);
  const [mapsError, setMapsError] = useState<string | null>(null);

  const query = mapQuery?.trim() ? mapQuery.trim() : `${resortName} Pakistan`;

  // Singleton loader so we don’t inject the script multiple times.
  const loadGoogleMaps = (() => {
    let promise: Promise<void> | null = null;
    return (key: string) => {
      if (promise) return promise;

      promise = new Promise<void>((resolve, reject) => {
        const w = window as any;
        if (w.google?.maps) {
          resolve();
          return;
        }

        const existing = document.querySelector<HTMLScriptElement>(
          'script[data-google-maps="true"]',
        );
        if (existing) {
          existing.addEventListener("load", () => resolve(), { once: true });
          existing.addEventListener(
            "error",
            () => reject(new Error("Failed to load Google Maps script")),
            { once: true },
          );
          return;
        }

        const script = document.createElement("script");
        script.dataset.googleMaps = "true";
        script.async = true;
        script.defer = true;
        script.src = `https://maps.googleapis.com/maps/api/js?key=${encodeURIComponent(
          key,
        )}&v=weekly&libraries=places`;
        script.onload = () => resolve();
        script.onerror = () =>
          reject(new Error("Failed to load Google Maps script"));
        document.head.appendChild(script);
      });

      return promise;
    };
  })();

  useEffect(() => {
    if (!apiKey) return;
    let cancelled = false;

    loadGoogleMaps(apiKey)
      .then(() => {
        if (cancelled) return;
        setMapsReady(true);
      })
      .catch((e) => {
        if (cancelled) return;
        setMapsError(e instanceof Error ? e.message : "Failed to load map");
      });

    return () => {
      cancelled = true;
    };
  }, [apiKey, loadGoogleMaps]);

  useEffect(() => {
    if (!mapsReady) return;
    if (!mapElRef.current) return;

    const w = window as any;
    const google = w.google as any;
    if (!google?.maps) return;

    const map = new google.maps.Map(mapElRef.current, {
      center: { lat: 30.3753, lng: 69.3451 }, // Pakistan fallback
      zoom: 12,
      mapTypeControl: false,
      fullscreenControl: true,
      zoomControl: true,
      streetViewControl: true,
    });

    const geocoder = new google.maps.Geocoder();
    geocoder.geocode({ address: query }, (results: any, status: any) => {
      if (status !== "OK" || !results?.[0]) return;
      const loc = results[0].geometry.location;
      map.setCenter(loc);
      map.setZoom(14);
      new google.maps.Marker({
        map,
        position: loc,
        title: resortName,
      });
    });
  }, [mapsReady, query, resortName]);

  return (
    <section className="mt-12 pb-10 border-b border-border">
      <Typography variant="h3" className="font-heading font-normal mb-3">
        Where You’ll Be
      </Typography>

      <div className="flex items-center gap-2 text-muted-foreground mb-6">
        <MapPin className="h-4 w-4 text-primary" />
        <Typography variant="body-sm" color="muted">
          {resortName}
        </Typography>
      </div>

      <div className="rounded-2xl overflow-hidden border border-border bg-muted/20">
        {!apiKey ? (
          <div className="h-[360px] flex items-center justify-center px-6 text-center">
            <Typography
              variant="body-sm"
              color="muted"
              className="max-w-[560px]"
            >
              Map is not configured. Add your Google Maps key as{" "}
              <span className="font-medium text-foreground">
                VITE_GOOGLE_MAPS_API_KEY
              </span>{" "}
              in an{" "}
              <span className="font-medium text-foreground">.env.local</span>{" "}
              file and restart the dev server.
            </Typography>
          </div>
        ) : mapsError ? (
          <div className="h-[360px] flex items-center justify-center px-6 text-center">
            <Typography
              variant="body-sm"
              color="muted"
              className="max-w-[560px]"
            >
              {mapsError}
            </Typography>
          </div>
        ) : (
          <div ref={mapElRef} className="w-full h-[360px]" />
        )}
      </div>
    </section>
  );
}

// ─── Things To Know ───────────────────────────────────────────────────────────

function ThingsToKnowSection({
  thingsToKnow,
}: {
  thingsToKnow: {
    accommodationPolicy: string[];
    houseRules: { checkIn: string; checkout: string };
    contactInformation: { contactName: string; phoneNo: string; email: string };
  };
}) {
  if (!thingsToKnow) return null;

  return (
    <section className="mt-12 pb-10 border-b border-border">
      <Typography variant="h3" className="font-heading font-normal mb-8">
        Things To Know
      </Typography>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Accommodation Policy */}
        <div className="bg-white lg:col-span-2 rounded-2xl border border-border shadow-[0_6px_22px_rgba(0,0,0,0.06)] p-7">
          <Typography variant="h4" className="font-heading font-normal mb-4">
            Accommodation Policy
          </Typography>

          <ul className="space-y-3 text-sm text-muted-foreground leading-relaxed">
            {thingsToKnow.accommodationPolicy.map((item, idx) => (
              <li key={idx} className="flex gap-3">
                <span className="mt-2 h-1.5 w-1.5 rounded-full bg-muted-foreground/60 shrink-0" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Right column stack */}
        <div className="flex flex-col gap-6">
          {/* House Rules */}
          <div className="bg-white rounded-2xl border border-border shadow-[0_6px_22px_rgba(0,0,0,0.06)] p-7">
            <Typography variant="h4" className="font-heading font-normal mb-4">
              House Rules
            </Typography>

            <div className="space-y-2 text-sm text-muted-foreground">
              <div className="flex items-center justify-between gap-4">
                <span className="font-medium text-foreground/80">
                  Check-in :
                </span>
                <span>{thingsToKnow.houseRules.checkIn}</span>
              </div>
              <div className="flex items-center justify-between gap-4">
                <span className="font-medium text-foreground/80">
                  Checkout :
                </span>
                <span>{thingsToKnow.houseRules.checkout}</span>
              </div>
            </div>
          </div>

          {/* Contact Information */}
          <div className="bg-white rounded-2xl border border-border shadow-[0_6px_22px_rgba(0,0,0,0.06)] p-7">
            <Typography variant="h4" className="font-heading font-normal mb-4">
              Contact Information
            </Typography>

            <div className="space-y-2 text-sm text-muted-foreground">
              <div className="flex items-start justify-between gap-4">
                <span className="font-medium text-foreground/80 whitespace-nowrap">
                  Contact Name :
                </span>
                <span className="text-right">
                  {thingsToKnow.contactInformation.contactName}
                </span>
              </div>
              <div className="flex items-start justify-between gap-4">
                <span className="font-medium text-foreground/80 whitespace-nowrap">
                  Phone No :
                </span>
                <span className="text-right">
                  {thingsToKnow.contactInformation.phoneNo}
                </span>
              </div>
              <div className="flex items-start justify-between gap-4">
                <span className="font-medium text-foreground/80 whitespace-nowrap">
                  Email :
                </span>
                <span className="text-right">
                  {thingsToKnow.contactInformation.email}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── Resort Page ─────────────────────────────────────────────────────────────

export default function ResortPage() {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  const resort = resorts.find((r) => r.slug === slug);

  if (!resort) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <Typography variant="h3" className="mb-4">
            Resort not found
          </Typography>
          <button
            type="button"
            onClick={() => navigate("/")}
            className="text-primary hover:underline"
          >
            Back to home
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-10 py-10">
        {/* Header */}
        <div className="flex items-start justify-between gap-6 mb-6">
          <div>
            <Typography variant="h2" className="mb-2">
              {resort.name}
            </Typography>
            <div className="flex items-center gap-1.5">
              <FaLocationDot size={14} className="text-primary shrink-0" />
              <Typography variant="body-sm" color="muted">
                {resort.location}
              </Typography>
            </div>
          </div>
          <div className="text-right shrink-0">
            <Typography variant="body-sm" color="muted" className="mb-0.5">
              Starting From
            </Typography>
            <div className="flex items-baseline gap-1 justify-end">
              <span className="font-heading text-3xl font-bold text-foreground">
                RS {resort.price.toLocaleString()}
              </span>
              <Typography variant="body-sm" color="muted">
                /Night
              </Typography>
            </div>
          </div>
        </div>

        {/* Gallery */}
        <ImageGallery images={resort.images} resortName={resort.name} />

        {/* Description */}
        <div className="mt-10 pb-10 border-b border-border">
          <Typography variant="h4" className="mb-4">
            Description
          </Typography>
          <Typography
            variant="body"
            color="muted"
            className="leading-relaxed max-w-3xl"
          >
            {resort.longDescription}
          </Typography>
        </div>

        {/* What This Place Offers */}
        <OfferingsSection offerings={resort.offerings} />

        {/* Nearby Attractions */}
        <NearbyAttractionsSection attractions={resort.nearbyAttractions} />

        {/* Activities */}
        <ActivitiesSection activities={resort.activities} />

        {/* Where You'll Sleep */}
        <RoomsSection rooms={resort.rooms} />

        {/* Where You'll Be */}
        <MapSection resortName={resort.name} mapQuery={resort.mapQuery} />

        {/* Things To Know */}
        <ThingsToKnowSection thingsToKnow={resort.thingsToKnow} />
      </div>
    </div>
  );
}
