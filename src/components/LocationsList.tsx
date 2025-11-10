import { MapPin, ArrowRight } from "lucide-react";
import { trackPhoneCall, trackWhatsAppClick } from "@/utils/analytics";
import { LOCATIONS } from "@/utils/locationData";

type LocationDisplay = {
  name: string;
  slug: string;
  serviceAreas: string[];
  region: string;
};

// Create display locations from location data
const LOCATION_DISPLAYS: LocationDisplay[] = LOCATIONS.map(loc => ({
  name: loc.name,
  slug: loc.slug,
  serviceAreas: loc.serviceAreas,
  region: "Ayrshire"
}));

// Add locations beyond Ayrshire
const OTHER_LOCATIONS: LocationDisplay[] = [
  {
    name: "Glasgow",
    slug: "glasgow",
    serviceAreas: ["Glasgow", "East Kilbride", "Paisley", "Clydebank", "Bearsden"],
    region: "Greater Glasgow"
  },
  {
    name: "Edinburgh",
    slug: "edinburgh",
    serviceAreas: ["Edinburgh", "Musselburgh", "Livingston", "Dalkeith"],
    region: "Lothians"
  },
  {
    name: "Lanarkshire",
    slug: "lanarkshire",
    serviceAreas: ["Lanark", "Hamilton", "Motherwell", "Airdrie", "Coatbridge"],
    region: "Lanarkshire"
  },
  {
    name: "Dumfries & Galloway",
    slug: "dumfries-galloway",
    serviceAreas: ["Dumfries", "Stranraer", "Annan", "Lockerbie"],
    region: "Dumfries & Galloway"
  }
];

const ALL_LOCATIONS = [...LOCATION_DISPLAYS, ...OTHER_LOCATIONS];

const LocationsList = () => {
  const otherRegions = OTHER_LOCATIONS;
  const uniqueRegions = [...new Set(otherRegions.map(loc => loc.region))];

  const handleCallClick = () => {
    trackPhoneCall('locations_page_call_button');
    window.location.href = "tel:+447856094070";
  };

  const handleWhatsAppClick = () => {
    trackWhatsAppClick('locations_page_whatsapp_button');
    window.open("https://wa.me/447856094070", "_blank");
  };

  return (
    <section className="py-20 px-4 bg-gradient-to-b from-background to-[hsl(var(--muted))]">
      <div className="container mx-auto max-w-7xl">
        {/* Ayrshire Locations */}
        <div className="mb-16">
          <h2 className="font-display text-3xl lg:text-4xl font-bold text-[hsl(var(--asphalt-grey))] mb-8">
            Ayrshire
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {LOCATION_DISPLAYS.map((location, index) => (
              <div
                key={index}
                className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow border border-gray-200"
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-2">
                    <MapPin className="w-5 h-5 text-red-600 flex-shrink-0" />
                    <h3 className="font-display text-xl font-bold text-[hsl(var(--asphalt-grey))]">
                      {location.name}
                    </h3>
                  </div>
                </div>
                <div className="mb-4">
                  <p className="text-sm font-semibold text-gray-600 mb-2">24/7 Service Areas:</p>
                  <p className="text-[hsl(var(--asphalt-grey))] text-sm">
                    {location.serviceAreas.slice(0, 5).join(", ")}{location.serviceAreas.length > 5 ? " and more" : ""}
                  </p>
                </div>
                <a
                  href={`/locations/${location.slug}`}
                  className="inline-flex items-center gap-2 text-red-600 hover:text-red-700 font-semibold text-sm transition-colors"
                >
                  View Details
                  <ArrowRight className="w-4 h-4" />
                </a>
              </div>
            ))}
          </div>
        </div>

        {/* Other Regions */}
        {uniqueRegions.map((region) => {
          const regionLocations = OTHER_LOCATIONS.filter(loc => loc.region === region);
          return (
            <div key={region} className="mb-16">
              <h2 className="font-display text-3xl lg:text-4xl font-bold text-[hsl(var(--asphalt-grey))] mb-8">
                {region}
              </h2>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {regionLocations.map((location, index) => (
                  <div
                    key={index}
                    className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow border border-gray-200"
                  >
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex items-center gap-2">
                        <MapPin className="w-5 h-5 text-red-600 flex-shrink-0" />
                        <h3 className="font-display text-xl font-bold text-[hsl(var(--asphalt-grey))]">
                          {location.name}
                        </h3>
                      </div>
                    </div>
                    <div className="mb-4">
                      <p className="text-sm font-semibold text-gray-600 mb-2">24/7 Service Areas:</p>
                      <p className="text-[hsl(var(--asphalt-grey))] text-sm">
                        {location.serviceAreas.slice(0, 5).join(", ")}{location.serviceAreas.length > 5 ? " and more" : ""}
                      </p>
                    </div>
                    <a
                      href={`/locations/${location.slug}`}
                      className="inline-flex items-center gap-2 text-red-600 hover:text-red-700 font-semibold text-sm transition-colors"
                    >
                      View Details
                      <ArrowRight className="w-4 h-4" />
                    </a>
                  </div>
                ))}
              </div>
            </div>
          );
        })}

        {/* Full Coverage Area Section */}
        <div className="mt-20 bg-gradient-to-br from-red-600 to-red-800 rounded-3xl p-8 lg:p-12 text-white">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="font-display text-3xl lg:text-4xl font-bold mb-6">
                Full Coverage Area
              </h2>
              <p className="text-lg mb-8 opacity-90">
                IC Roofing & Property Maintenance provides comprehensive roofing services throughout Ayrshire and across Scotland. Our strategically positioned team ensures rapid response times for emergency repairs and on-site roofing services.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <button
                  onClick={handleCallClick}
                  className="inline-flex items-center justify-center px-6 py-3 bg-white text-red-600 hover:bg-gray-100 font-semibold rounded-full transition-colors"
                >
                  Call 07856 094070
                </button>
                <button
                  onClick={handleWhatsAppClick}
                  className="inline-flex items-center justify-center px-6 py-3 border-2 border-white text-white hover:bg-white/10 font-semibold rounded-full transition-colors"
                >
                  WhatsApp Us
                </button>
              </div>
            </div>
            <div className="bg-white/10 rounded-2xl p-6">
              <div className="grid grid-cols-3 gap-6 text-center">
                <div>
                  <div className="text-4xl font-bold mb-2">30 min</div>
                  <div className="text-sm opacity-90">Average Response Time</div>
                </div>
                <div>
                  <div className="text-4xl font-bold mb-2">24/7</div>
                  <div className="text-sm opacity-90">Emergency Service</div>
                </div>
                <div>
                  <div className="text-4xl font-bold mb-2">50+</div>
                  <div className="text-sm opacity-90">Towns & Cities</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Service Coverage Map */}
        <div className="mt-16">
          <div className="bg-white rounded-2xl shadow-lg p-6">
            <h3 className="font-display text-2xl lg:text-3xl font-bold text-[hsl(var(--asphalt-grey))] mb-6 text-center">
              Service Coverage Map
            </h3>
            <div className="aspect-video rounded-xl overflow-hidden">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d4457.848!2d-4.498397523040677!3d55.61172757307901!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x488843447467af25%3A0x4637132ed3c0669b!2sKilmarnock!5e0!3m2!1sen!2suk!4v1731087000000!5m2!1sen!2suk"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="IC Roofing & Property Maintenance - Ayrshire Coverage Map"
                className="w-full h-full"
              ></iframe>
            </div>
            <p className="text-center text-gray-600 mt-4 text-sm">
              Based in Kilmarnock, serving all of Ayrshire and Scotland
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default LocationsList;

