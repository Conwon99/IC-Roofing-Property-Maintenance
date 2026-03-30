import { Phone, MapPin, Mail } from "lucide-react";
import LazyImage from "@/components/LazyImage";
import { Button } from "@/components/ui/button";
import { trackPhoneCall, trackQuoteRequest } from "@/utils/analytics";
import TrackedPhoneLink from "@/components/TrackedPhoneLink";

interface PageHeroProps {
  backgroundImage: string;
  title: string;
  subtitle?: string;
  description: string;
  showContactButtons?: boolean;
}

const PageHero = ({ backgroundImage, title, subtitle, description, showContactButtons = true }: PageHeroProps) => {
  const handleCallClick = () => {
    trackPhoneCall('page_hero_call_button');
  };

  const handleMessageClick = () => {
    trackQuoteRequest('page_hero_message_button', []);
    window.location.href = "/contact";
  };

  return (
    <section className="relative bg-background min-h-[60vh] flex items-center pt-32 pb-12 px-4 overflow-hidden w-full">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <LazyImage
          src={backgroundImage}
          alt={title}
          className="w-full h-full object-cover object-[center_40%]"
          loading="eager"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/50 to-black/20"></div>
      </div>
      
      <div className="container mx-auto max-w-7xl relative z-10 px-4 sm:px-6 lg:px-8">
        <div className="flex justify-center">
          <div className="max-w-4xl w-full">
            {/* Text Content */}
            <div className="text-center space-y-8">
              <div className="space-y-6">
                <div className="flex items-center justify-center gap-4 flex-wrap">
                  {subtitle && (
                    <h2 className="font-display font-semibold text-sm sm:text-base lg:text-lg text-white drop-shadow-lg flex items-center gap-2 flex-shrink-0">
                      <MapPin className="w-4 h-4 sm:w-5 sm:h-5 flex-shrink-0" />
                      <span>{subtitle}</span>
                    </h2>
                  )}
                  <h1 className="font-display font-bold text-3xl sm:text-4xl md:text-5xl lg:text-6xl text-white leading-tight drop-shadow-lg px-2">
                    <span className="bg-gradient-to-r from-red-400 to-red-600 bg-clip-text text-transparent">
                      {title}
                    </span>
                  </h1>
                </div>
                <p className="text-base sm:text-lg text-white/90 font-medium max-w-2xl mx-auto leading-relaxed drop-shadow-md px-2">
                  {description}
                </p>
              </div>

              {/* Quick Contact */}
              {showContactButtons && (
                <div className="pt-4 border-t border-white/20">
                  <p className="text-white text-base sm:text-lg font-semibold mb-3 text-center px-2">
                    Contact us today for a <span className="font-bold text-red-400">FREE QUOTE</span>
                  </p>
                  <div className="flex flex-col sm:flex-row sm:flex-nowrap sm:items-center gap-4 w-full justify-center px-2">
                    <Button 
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
                            <span className="text-sm text-gray-300 font-medium leading-none">CALL US NOW</span>
                            <span className="text-xl sm:text-2xl md:text-3xl font-bold text-white whitespace-nowrap leading-none">
                              {phoneText}
                            </span>
                          </div>
                        </>
                      )}
                    />
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PageHero;

