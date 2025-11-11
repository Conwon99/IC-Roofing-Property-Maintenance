import { Facebook, Instagram } from "lucide-react";
import { trackExternalLink, trackPhoneCall } from "@/utils/analytics";
import { SERVICES } from "@/utils/serviceData";
import { LOCATIONS } from "@/utils/locationData";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const handleCallClick = () => {
    trackPhoneCall('footer_call_button');
    window.location.href = "tel:+447856094070";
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