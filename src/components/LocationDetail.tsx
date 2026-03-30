import { MapPin, Phone, Clock, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { trackPhoneCall, trackQuoteRequest } from "@/utils/analytics";
import { LOCATION_CONTENT, getLocationContent } from "@/utils/locationContent";
import TrackedPhoneLink from "@/components/TrackedPhoneLink";
import LocationAboutUs from "@/components/LocationAboutUs";
import LocationServicesGrid from "@/components/LocationServicesGrid";
import Gallery from "@/components/Gallery";
import Reviews from "@/components/Reviews";

type LocationDetail = {
  name: string;
  slug: string;
  description: string;
  serviceAreas: string[];
  commonServiceLocations: string[];
  responseTime: string;
};

interface LocationDetailProps {
  location: LocationDetail;
}

const LocationDetail = ({ location }: LocationDetailProps) => {
  const handleCallClick = () => {
    trackPhoneCall('location_detail_call_button');
  };

  const handleQuoteClick = () => {
    trackQuoteRequest('location_detail_quote_button', [location.name]);
    window.location.href = "/contact";
  };

  const roofingServices = [
    "Emergency Roof Repairs",
    "New Roofs & Re-roofs",
    "Storm Damage Repairs",
    "Leak Detection & Fixing",
    "Tile & Slate Replacement",
    "Chimney Work & Repairs",
    "Re-pointing & Weatherproofing",
    "Moss Removal & Roof Cleaning",
    "Gutter Repairs & Replacement",
    "Insurance Work"
  ];

  const reasons = [
    "Local Expertise - We know Ayrshire's weather patterns and common roofing issues",
    "Fast Response - Mobile teams ready to deploy 24/7",
    "Fair Pricing - Transparent quotes with no hidden fees",
    "All Roof Types - Tiled, slated, flat roofs, and more",
    "Commercial & Residential - Projects of all sizes"
  ];

  // Get expanded content for this location
  const content = (location.slug && LOCATION_CONTENT[location.slug.toLowerCase()]) || 
    getLocationContent(location.name, location.serviceAreas, location.commonServiceLocations);

  return (
    <section className="py-20 px-4 bg-gradient-to-b from-background to-[hsl(var(--muted))]">
      <div className="container mx-auto max-w-7xl">
        <LocationAboutUs location={location} />
        <LocationServicesGrid location={location} />
        <Gallery />
        <Reviews />

        {/* Main Content */}
        <div className="mb-16">
          <div className="max-w-4xl">
            <h1 className="font-display text-4xl lg:text-5xl font-bold text-[hsl(var(--asphalt-grey))] mb-6">
              Professional Roofing Services in {location.name}, Ayrshire
            </h1>
            <div className="prose prose-lg max-w-none text-[hsl(var(--asphalt-grey))]">
              <p className="text-xl leading-relaxed mb-8">
                {content.introduction}
              </p>
            </div>
          </div>
        </div>

        {/* Service Coverage */}
        <div className="bg-white rounded-2xl shadow-md p-8 lg:p-10 mb-12">
          <h2 className="font-display text-3xl lg:text-4xl font-bold text-[hsl(var(--asphalt-grey))] mb-6">
            Areas We Serve in {location.name}
          </h2>
          <div className="prose prose-lg max-w-none text-[hsl(var(--asphalt-grey))]">
            <p className="text-lg leading-relaxed">
              {content.serviceCoverage}
            </p>
          </div>
        </div>

        {/* Local Weather & Conditions */}
        <div className="bg-card rounded-2xl shadow-md p-8 lg:p-10 mb-12">
          <h2 className="font-display text-3xl lg:text-4xl font-bold text-[hsl(var(--asphalt-grey))] mb-6">
            {location.name} Weather & Roofing Challenges
          </h2>
          <div className="prose prose-lg max-w-none text-[hsl(var(--asphalt-grey))]">
            <p className="text-lg leading-relaxed">
              {content.localWeather}
            </p>
          </div>
        </div>

        {/* Emergency Service Section */}
        <div className="bg-red-50 border-l-4 border-red-600 p-6 rounded-lg mb-12">
          <div className="flex items-start gap-4">
            <Clock className="w-6 h-6 text-red-600 flex-shrink-0 mt-1" />
            <div>
              <h2 className="font-display text-2xl font-bold text-[hsl(var(--asphalt-grey))] mb-2">
                Emergency Roofing in {location.name}
              </h2>
              <p className="text-[hsl(var(--asphalt-grey))] mb-4">
                Our roofing teams are strategically positioned to respond quickly to emergencies in {location.name} and surrounding areas. Whether you have a leak, storm damage, or urgent repair needed, we'll get to you fast.
              </p>
              <p className="text-[hsl(var(--asphalt-grey))] font-semibold">
                <strong>Response time:</strong> {location.responseTime}
              </p>
            </div>
          </div>
        </div>

        {/* Services We Provide */}
        <div className="bg-white rounded-2xl shadow-md p-8 lg:p-10 mb-12">
          <h2 className="font-display text-3xl lg:text-4xl font-bold text-[hsl(var(--asphalt-grey))] mb-6">
            Services We Provide in {location.name}
          </h2>
          <div className="prose prose-lg max-w-none text-[hsl(var(--asphalt-grey))] mb-6">
            <p className="text-lg leading-relaxed">
              {content.servicesProvided}
            </p>
          </div>
          <div className="grid md:grid-cols-2 gap-4 mt-6">
            {roofingServices.map((service, index) => (
              <div key={index} className="flex items-start gap-3 p-4 bg-gray-50 rounded-lg border border-gray-200">
                <Check className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
                <span className="text-[hsl(var(--asphalt-grey))]">{service}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Local Areas */}
        <div className="bg-card rounded-2xl shadow-md p-8 lg:p-10 mb-12">
          <h2 className="font-display text-3xl lg:text-4xl font-bold text-[hsl(var(--asphalt-grey))] mb-6">
            Areas We Cover in {location.name}
          </h2>
          <div className="prose prose-lg max-w-none text-[hsl(var(--asphalt-grey))]">
            <p className="text-lg leading-relaxed mb-6">
              {content.localAreas}
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-3 mt-6">
            {location.serviceAreas.map((area, index) => (
              <div key={index} className="flex items-center gap-2 p-3 bg-white rounded-lg border border-gray-200">
                <MapPin className="w-4 h-4 text-red-600 flex-shrink-0" />
                <span className="text-[hsl(var(--asphalt-grey))]">{area}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Why Choose Us */}
        <div className="bg-white rounded-2xl shadow-md p-8 lg:p-10 mb-12">
          <h2 className="font-display text-3xl lg:text-4xl font-bold text-[hsl(var(--asphalt-grey))] mb-6">
            Why Choose IC Roofing in {location.name}?
          </h2>
          <div className="prose prose-lg max-w-none text-[hsl(var(--asphalt-grey))]">
            <p className="text-lg leading-relaxed mb-6">
              {content.whyChooseUs}
            </p>
          </div>
          <div className="space-y-4 mt-6">
            {reasons.map((reason, index) => (
              <div key={index} className="flex items-start gap-3 p-4 bg-gray-50 rounded-lg border border-gray-200">
                <div className="w-6 h-6 bg-red-600 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                  <span className="text-white text-sm font-bold">{index + 1}</span>
                </div>
                <p className="text-[hsl(var(--asphalt-grey))]">{reason}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Common Service Locations */}
        {location.commonServiceLocations.length > 0 && (
          <div className="bg-card rounded-2xl shadow-md p-8 lg:p-10 mb-12">
            <h2 className="font-display text-3xl lg:text-4xl font-bold text-[hsl(var(--asphalt-grey))] mb-6">
              Common Service Locations in {location.name}
            </h2>
            <div className="grid md:grid-cols-2 gap-4">
              {location.commonServiceLocations.map((loc, index) => (
                <div key={index} className="flex items-center gap-3 p-4 bg-white rounded-lg border border-gray-200">
                  <MapPin className="w-5 h-5 text-red-600 flex-shrink-0" />
                  <span className="text-[hsl(var(--asphalt-grey))]">{loc}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* FAQ */}
        {content.faq && (
          <div className="bg-white rounded-3xl shadow-lg p-8 lg:p-12 mb-12">
            <h2 className="font-display text-3xl lg:text-4xl font-bold text-[hsl(var(--asphalt-grey))] mb-8">
              Frequently Asked Questions
            </h2>
            <div className="space-y-6">
              {content.faq.map((item, index) => (
                <div key={index} className="border-b border-gray-200 pb-6 last:border-b-0 last:pb-0">
                  <h3 className="font-display text-xl font-bold text-[hsl(var(--asphalt-grey))] mb-3">
                    {item.question}
                  </h3>
                  <p className="text-lg text-[hsl(var(--asphalt-grey))] opacity-80 leading-relaxed">
                    {item.answer}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* CTA Section */}
        <div className="bg-gradient-to-r from-red-600 to-red-800 rounded-3xl p-8 lg:p-12 text-white text-center mb-12">
          <h2 className="font-display text-3xl lg:text-4xl font-bold mb-4">
            Get Back to Protection Fast
          </h2>
          <p className="text-xl mb-8 opacity-90 max-w-3xl mx-auto">
            Don't let roofing problems in {location.name} cause damage to your property. Call IC Roofing now for immediate assistance.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-6">
            <TrackedPhoneLink
              onClick={handleCallClick}
              className="inline-flex items-center justify-center gap-2 bg-white text-red-600 hover:bg-gray-100 font-semibold py-6 px-8 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 text-lg"
              renderContent={(phoneText) => (
                <>
                  <Phone className="w-5 h-5 mr-2" />
                  <span>Call {phoneText}</span>
                </>
              )}
            />
            <Button
              onClick={handleQuoteClick}
              variant="outline"
              className="border-2 border-white text-white hover:bg-white/10 font-semibold py-6 px-8 rounded-full transition-colors text-lg"
            >
              Get a Free Quote
            </Button>
          </div>
          <p className="text-lg font-semibold">
            24/7 Emergency Service Available
          </p>
        </div>

        {/* Service Areas & Services Grid */}
        <div className="grid md:grid-cols-2 gap-8">
          <div className="bg-white rounded-lg shadow-sm p-6 border border-gray-200">
            <h3 className="font-display text-2xl font-bold text-[hsl(var(--asphalt-grey))] mb-4">
              Service Areas
            </h3>
            <ul className="space-y-2">
              {location.serviceAreas.slice(0, 6).map((area, index) => (
                <li key={index} className="flex items-center gap-2 text-[hsl(var(--asphalt-grey))]">
                  <MapPin className="w-4 h-4 text-red-600 flex-shrink-0" />
                  <span>{area}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-white rounded-lg shadow-sm p-6 border border-gray-200">
            <h3 className="font-display text-2xl font-bold text-[hsl(var(--asphalt-grey))] mb-4">
              Roofing Services
            </h3>
            <ul className="space-y-2">
              {roofingServices.slice(0, 6).map((service, index) => (
                <li key={index} className="flex items-center gap-2 text-[hsl(var(--asphalt-grey))]">
                  <Check className="w-4 h-4 text-red-600 flex-shrink-0" />
                  <span>{service}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};

export default LocationDetail;

