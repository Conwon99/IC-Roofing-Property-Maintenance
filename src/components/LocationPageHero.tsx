import { Mail, Phone, Star } from "lucide-react";
import { trackPhoneCall, trackQuoteRequest } from "@/utils/analytics";
import LazyImage from "@/components/LazyImage";
import TrackedPhoneLink from "@/components/TrackedPhoneLink";
import { Button } from "@/components/ui/button";

export type LocationPageHeroProps = {
  backgroundImage: string;
  locationName: string;
  description: string;
};

export default function LocationPageHero({
  backgroundImage,
  locationName,
  description,
}: LocationPageHeroProps) {
  const handleCallClick = () => {
    trackPhoneCall("location_hero_call_button");
  };

  const handleMessageClick = () => {
    trackQuoteRequest("location_hero_message_button", [locationName]);
    window.location.href = "/contact";
  };

  return (
    <section className="relative bg-background min-h-[60vh] flex items-center py-20 px-4 pt-32 overflow-hidden w-full">
      <div className="absolute inset-0 z-0">
        <LazyImage
          src={backgroundImage}
          alt={`Roofing services in ${locationName}`}
          className="w-full h-full object-cover object-center"
          loading="eager"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/65 to-black/20"></div>
      </div>

      <div className="container mx-auto max-w-7xl relative z-10 px-4 sm:px-6 lg:px-8">
        <div className="flex justify-center lg:justify-between lg:items-end gap-8">
          <div className="max-w-4xl w-full">
            <div className="text-left space-y-8">
              <div className="space-y-6">
                <p className="uppercase tracking-[0.4em] text-xs sm:text-sm text-red-400 font-semibold px-2">
                  Roofing Specialists
                </p>
                <h1 className="font-display font-bold text-3xl sm:text-4xl md:text-5xl lg:text-6xl text-white leading-tight drop-shadow-lg px-2">
                  Professional Roofing Services{" "}
                  <span className="bg-gradient-to-r from-red-400 to-red-600 bg-clip-text text-transparent">
                    {locationName}
                  </span>
                </h1>

                <p className="text-base sm:text-lg text-white/90 font-medium max-w-2xl leading-relaxed drop-shadow-md px-2">
                  {description}
                </p>
              </div>

              <div className="pt-4 border-t border-white/20">
                <p className="text-white text-base sm:text-lg font-semibold mb-3 text-left px-2">
                  Message us or call us for a{" "}
                  <span className="font-bold text-red-400">FREE QUOTE</span>
                </p>
                <div className="px-2 flex flex-col lg:flex-row lg:items-center gap-4">
                  <div className="flex flex-col sm:flex-row sm:flex-nowrap sm:items-center gap-4 w-full lg:w-auto justify-center lg:justify-start">
                    <Button
                      type="button"
                      onClick={handleMessageClick}
                      className="inline-flex items-center justify-center gap-3 px-6 sm:px-10 py-6 sm:py-8 sm:self-center bg-red-600 hover:bg-red-700 text-white rounded-full font-semibold shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 text-base sm:text-lg"
                    >
                      <Mail className="w-8 h-8" />
                      Message
                    </Button>

                    <TrackedPhoneLink
                      onClick={handleCallClick}
                      className="inline-flex items-center gap-3 sm:gap-4 px-6 sm:px-10 py-6 sm:py-8 sm:self-center bg-transparent hover:bg-transparent text-white rounded-full font-semibold shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105"
                      renderContent={(phoneText) => (
                        <>
                          <div className="w-12 h-12 sm:w-14 sm:h-14 bg-white rounded-full flex items-center justify-center shadow-md">
                            <Phone className="w-6 h-6 sm:w-7 sm:h-7 text-red-600" />
                          </div>
                          <div className="flex flex-col items-start justify-center leading-none">
                            <span className="text-sm text-gray-300 font-medium leading-none">
                              Call Us Anytime
                            </span>
                            <span className="text-xl sm:text-2xl md:text-3xl font-bold text-white whitespace-nowrap leading-none">
                              {phoneText}
                            </span>
                          </div>
                        </>
                      )}
                    />
                  </div>
                  <div className="lg:hidden">
                    <div className="rounded-2xl bg-black/80 backdrop-blur-sm border border-white/10 px-4 py-3 shadow-xl w-fit">
                      <div className="flex items-center gap-2 mb-1">
                        <div className="h-8 w-8 rounded-full bg-[#1877F2] flex items-center justify-center text-white text-xl font-bold leading-none">
                          f
                        </div>
                        <span className="text-white/90 text-2xl font-bold leading-none">
                          5.0
                        </span>
                        <div className="flex items-center gap-1 text-[#f2c94c]">
                          <Star className="w-4 h-4 fill-current" />
                          <Star className="w-4 h-4 fill-current" />
                          <Star className="w-4 h-4 fill-current" />
                          <Star className="w-4 h-4 fill-current" />
                          <Star className="w-4 h-4 fill-current" />
                        </div>
                      </div>
                      <p className="text-white/70 text-sm font-medium">
                        Based on <span className="text-white font-semibold">11 reviews</span>
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="hidden lg:block shrink-0 mb-4 lg:ml-auto">
            <div className="rounded-2xl bg-black/80 backdrop-blur-sm border border-white/10 px-4 py-3 shadow-xl">
              <div className="flex items-center gap-2 mb-1">
                <div className="h-8 w-8 rounded-full bg-[#1877F2] flex items-center justify-center text-white text-xl font-bold leading-none">
                  f
                </div>
                <span className="text-white/90 text-2xl font-bold leading-none">
                  5.0
                </span>
                <div className="flex items-center gap-1 text-[#f2c94c]">
                  <Star className="w-4 h-4 fill-current" />
                  <Star className="w-4 h-4 fill-current" />
                  <Star className="w-4 h-4 fill-current" />
                  <Star className="w-4 h-4 fill-current" />
                  <Star className="w-4 h-4 fill-current" />
                </div>
              </div>
              <p className="text-white/70 text-sm font-medium">
                Based on <span className="text-white font-semibold">11 reviews</span>
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

