import { Facebook, Instagram, MapPin, Phone } from "lucide-react";
import { trackExternalLink, trackPhoneCall } from "@/utils/analytics";
import { SERVICES } from "@/utils/serviceData";
import { LOCATIONS } from "@/utils/locationData";
import TrackedPhoneLink from "@/components/TrackedPhoneLink";

const GOOGLE_MAPS_EMBED_URL = "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2228.097486057101!2d-4.498397523040677!3d55.61172757307901!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x488843447467af25%3A0x4637132ed3c0669b!2sKilmarnock!5e0!3m2!1sen!2suk!4v1731087000000!5m2!1sen!2suk";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const handleCallClick = () => {
    trackPhoneCall('footer_call_button');
  };

  // Get main locations (first 6 for display)
  const mainLocations = LOCATIONS.slice(0, 6);

  return (
    <footer className="bg-black text-white py-16 px-4">
      <div className="container mx-auto max-w-7xl relative z-10">
        {/* Main Footer Content */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12 mb-12">
          {/* Services */}
          <div>
            <h4 className="font-display text-lg font-bold text-white mb-4 uppercase tracking-wide">
              Services
            </h4>
            <ul className="space-y-2">
              {SERVICES.map((service) => (
                <li key={service.slug}>
                  <a 
                    href={`/services/${service.slug}`}
                    className="text-white/70 hover:text-white transition-colors text-sm"
                  >
                    {service.title}
                  </a>
                </li>
              ))}
              <li>
                <a 
                  href="/services"
                  className="text-white/70 hover:text-white transition-colors text-sm font-semibold"
                >
                  All Services →
                </a>
              </li>
            </ul>
          </div>

          {/* Service Areas */}
          <div>
            <h4 className="font-display text-lg font-bold text-white mb-4 uppercase tracking-wide">
              Service Areas
            </h4>
            <ul className="space-y-2">
              {mainLocations.map((location) => (
                <li key={location.slug}>
                  <a 
                    href={`/locations/${location.slug}`}
                    className="text-white/70 hover:text-white transition-colors text-sm"
                  >
                    {location.name}
                  </a>
                </li>
              ))}
              <li>
                <a 
                  href="/locations"
                  className="text-white/70 hover:text-white transition-colors text-sm font-semibold"
                >
                  All Locations →
                </a>
              </li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="font-display text-lg font-bold text-white mb-4 uppercase tracking-wide">
              Company
            </h4>
            <ul className="space-y-2">
              <li>
                <a 
                  href="/about"
                  className="text-white/70 hover:text-white transition-colors text-sm"
                >
                  About Us
                </a>
              </li>
              <li>
                <a 
                  href="/contact"
                  className="text-white/70 hover:text-white transition-colors text-sm"
                >
                  Contact Us
                </a>
              </li>
              <li>
                <a 
                  href="/services/emergency-roofing"
                  className="text-white/70 hover:text-white transition-colors text-sm"
                >
                  Emergency Service
                </a>
              </li>
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h4 className="font-display text-lg font-bold text-white mb-4 uppercase tracking-wide">
              Resources
            </h4>
            <ul className="space-y-2">
              <li>
                <a 
                  href="/contact"
                  className="text-white/70 hover:text-white transition-colors text-sm"
                >
                  Free Quote
                </a>
              </li>
              <li>
                <a 
                  href="/services"
                  className="text-white/70 hover:text-white transition-colors text-sm"
                >
                  Our Services
                </a>
              </li>
              <li>
                <a 
                  href="/locations"
                  className="text-white/70 hover:text-white transition-colors text-sm"
                >
                  Service Areas
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="grid gap-6 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,0.9fr)] mb-12">
          <div className="overflow-hidden rounded-2xl border border-white/10 bg-white/5">
            <div className="aspect-[16/9]">
              <iframe
                src={GOOGLE_MAPS_EMBED_URL}
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="IC Roofing & Property Maintenance coverage map"
                className="h-full w-full"
              ></iframe>
            </div>
          </div>

          <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
            <h4 className="font-display text-lg font-bold text-white mb-3 uppercase tracking-wide">
              Coverage Map
            </h4>
            <p className="text-sm text-white/70 mb-5">
              Based in Kilmarnock and serving Ayrshire, Glasgow, and projects across Scotland.
            </p>

            <div className="space-y-3 text-sm text-white/70 mb-6">
              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 mt-0.5 text-white flex-shrink-0" />
                <span>Kilmarnock, Ayrshire KA1</span>
              </div>
              <div className="flex items-start gap-3">
                <Phone className="w-4 h-4 mt-0.5 text-white flex-shrink-0" />
                <TrackedPhoneLink
                  onClick={handleCallClick}
                  className="inline-flex items-center justify-center rounded-full bg-red-600 px-4 py-2 text-sm font-semibold text-white hover:bg-red-700 transition-colors shadow-sm"
                  renderContent={(phoneText) => `Call ${phoneText}`}
                />
              </div>
            </div>

            <a
              href="/contact"
              className="inline-flex items-center justify-center rounded-full bg-white px-5 py-3 text-sm font-semibold text-black hover:bg-white/90 transition-colors"
            >
              Request a Free Quote
            </a>
          </div>
        </div>

        {/* Social Media & Bottom Bar */}
        <div className="border-t border-white/20 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            {/* Social Media */}
            <div className="flex items-center gap-4">
              <a
                href="https://www.facebook.com/profile.php?id=61572246066567"
                target="_blank"
                rel="noopener noreferrer"
                className="text-white/70 hover:text-white transition-colors"
                onClick={() => trackExternalLink('https://www.facebook.com/profile.php?id=61572246066567', 'Facebook')}
                aria-label="Facebook"
              >
                <Facebook className="w-6 h-6" />
              </a>
              <a
                href="https://www.instagram.com/icroofingayrshire"
                target="_blank"
                rel="noopener noreferrer"
                className="text-white/70 hover:text-white transition-colors"
                onClick={() => trackExternalLink('https://www.instagram.com/icroofingayrshire', 'Instagram')}
                aria-label="Instagram"
              >
                <Instagram className="w-6 h-6" />
              </a>
            </div>

            {/* Copyright */}
            <div className="text-white/70 text-sm text-center md:text-right">
              <p>© {currentYear} IC Roofing & Property Maintenance. All rights reserved.</p>
              <p className="mt-1">
                Website Design by{' '}
                <a 
                  href="https://codapixel.com/" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-white hover:text-gray-300 transition-colors font-semibold"
                  onClick={() => trackExternalLink('https://codapixel.com/', 'CodaPixel')}
                >
                  CodaPixel
                </a>
              </p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;