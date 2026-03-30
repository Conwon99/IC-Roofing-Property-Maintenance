import { Facebook } from "lucide-react";
import LazyImage from "@/components/LazyImage";
import { trackExternalLink } from "@/utils/analytics";

type LocationAboutUsProps = {
  location: {
    name: string;
    serviceAreas: string[];
  };
};

export default function LocationAboutUs({ location }: LocationAboutUsProps) {
  const nearbyAreas = location.serviceAreas.slice(0, 4).join(", ");

  return (
    <section className="pt-8 pb-12 sm:pt-12 sm:pb-16 lg:pt-16 lg:pb-20 px-4 sm:px-6 lg:px-8 bg-[hsl(var(--asphalt-grey))] overflow-x-hidden rounded-3xl mb-16">
      <div className="container mx-auto max-w-7xl w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-12 lg:gap-16 items-center">
          <div className="space-y-6 sm:space-y-8 order-1">
            <div className="space-y-4 sm:space-y-6">
              <h2 className="font-display font-bold text-2xl sm:text-3xl lg:text-4xl xl:text-5xl text-white leading-tight">
                ABOUT IC ROOFING IN {location.name.toUpperCase()}
              </h2>
              <div className="w-12 sm:w-16 h-1 bg-primary"></div>

              <p className="text-sm sm:text-base lg:text-lg text-white/90 leading-relaxed max-w-full lg:max-w-2xl break-words">
                IC Roofing & Property Maintenance is a family-run roofing specialist
                serving {location.name} and nearby areas including {nearbyAreas}.
                Led by Iain and Conner, our hands-on team delivers reliable roof
                repairs, re-roofs, chimney work, re-pointing, and property
                maintenance for homes and businesses throughout the area. Customers
                in {location.name} trust us for fast response times, honest pricing,
                and workmanship built to handle Scotland&apos;s toughest weather.
              </p>

              <div className="flex items-center gap-3 sm:gap-4">
                <a
                  href="https://www.facebook.com/profile.php?id=61572246066567"
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() =>
                    trackExternalLink(
                      "https://www.facebook.com/profile.php?id=61572246066567",
                      `location_about_us_facebook_${location.name.toLowerCase()}`
                    )
                  }
                  className="w-10 h-10 sm:w-12 sm:h-12 bg-blue-600 rounded-full flex items-center justify-center hover:bg-blue-700 transition-colors flex-shrink-0"
                >
                  <Facebook className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
                </a>
              </div>
            </div>
          </div>

          <div className="flex justify-center order-2">
            <div className="text-center w-full max-w-sm sm:max-w-md lg:max-w-lg">
              <div className="mb-4 sm:mb-6 mx-auto">
                <LazyImage
                  src="/Logo/icroofing-removebg-preview.png"
                  alt={`IC Roofing & Property Maintenance serving ${location.name}`}
                  className="w-full h-auto max-w-[220px] sm:max-w-[260px] lg:max-w-[340px] object-contain mx-auto drop-shadow-[0_6px_18px_rgba(239,68,68,0.4)]"
                />
              </div>
              <h3 className="font-display font-bold text-xl sm:text-2xl lg:text-3xl text-white mb-1 sm:mb-2">
                IC ROOFING & PROPERTY MAINTENANCE
              </h3>
              <p className="text-white/80 text-sm sm:text-base lg:text-lg">
                {location.name} • Reliable • Trusted • Always Open
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

