import { Phone, Mail, MapPin, Facebook } from "lucide-react";
import { trackExternalLink } from "@/utils/analytics";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-black text-white py-16 px-4">
      <div className="container mx-auto max-w-6xl relative z-10">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {/* Company Info */}
          <div className="space-y-6">
            <div>
              <h3 className="font-display text-2xl font-bold text-white mb-4">
                IC Roofing & Property Maintenance
              </h3>
              <p className="text-white leading-relaxed">
                Trusted roofing specialists based in Kilmarnock, serving Ayrshire and all of Scotland. 
                Our skilled team delivers reliable roof repairs, new roofs, chimney work, emergency call-outs, and moss removal with fast response times and free quotes.
              </p>
            </div>
            
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-white" />
                <span className="text-white">07856 094070</span>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-white" />
                <span className="text-white">icroofingayrshire@gmail.com</span>
              </div>
              <div className="flex items-center gap-3">
                <MapPin className="w-5 h-5 text-white" />
                <span className="text-white">Kilmarnock, Ayrshire & All of Scotland</span>
              </div>
            </div>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-display text-xl font-bold text-white mb-6">
              Our Services
            </h4>
            <ul className="space-y-3 text-white">
              <li>
                <a href="#services" className="hover:text-gray-300 transition-colors">
                  • New Roofs & Re-roofs
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-gray-300 transition-colors">
                  • Roof Repairs
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-gray-300 transition-colors">
                  • Emergency Roofing
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-gray-300 transition-colors">
                  • Chimney Work
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-gray-300 transition-colors">
                  • Moss Removal & Cleaning
                </a>
              </li>
            </ul>
          </div>

          {/* Service Areas */}
          <div>
            <h4 className="font-display text-xl font-bold text-white mb-6">
              Service Areas
            </h4>
            <ul className="space-y-3 text-white">
              <li>
                • Roofing Kilmarnock
              </li>
              <li>
                • Roofing Ayrshire
              </li>
              <li>
                • Roofing Glasgow
              </li>
              <li>
                • Emergency Roofing Scotland
              </li>
              <li>
                • Roof Repairs Ayrshire
              </li>
              <li>
                • All of Scotland
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/20 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="text-white text-sm">
              © {currentYear} IC Roofing & Property Maintenance. All rights reserved.
            </div>
            <div className="text-white/70 text-sm text-center">
              Professional roofing services in Kilmarnock, Ayrshire and across Scotland.
              <br />
              Website Design by{' '}
              <a 
                href="https://codapixel.com/" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-white font-semibold hover:text-gray-300 transition-colors"
                onClick={() => trackExternalLink('https://codapixel.com/', 'CodaPixel')}
              >
                CodaPixel
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;