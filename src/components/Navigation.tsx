import { Button } from "@/components/ui/button";
import { Menu, X, Phone, ChevronDown } from "lucide-react";
import { useState, useEffect } from "react";
import LazyImage from "@/components/LazyImage";
import { trackPhoneCall, trackNavigation, trackQuoteRequest } from "@/utils/analytics";
import TrackedPhoneLink from "@/components/TrackedPhoneLink";

const Navigation = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isServicesOpen, setIsServicesOpen] = useState(false);
  const [isMobileServicesOpen, setIsMobileServicesOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isHomePage, setIsHomePage] = useState(true);
  const [currentPath, setCurrentPath] = useState('');

  const serviceLinks = [
    { label: "All Services", href: "/services" },
    { label: "New Roofs & Re-roofs", href: "/services/new-roofs-re-roofs" },
    { label: "Roof Repairs", href: "/services/roof-repairs" },
    { label: "Emergency Roofing", href: "/services/emergency-roofing" },
    { label: "Chimney Work", href: "/services/chimney-work" },
    { label: "Re-pointing", href: "/services/re-pointing" },
    { label: "Moss Removal & Roof Cleaning", href: "/services/moss-removal-roof-cleaning" },
    { label: "Minor Repairs", href: "/services/minor-repairs" },
    { label: "Fascias, Soffits & Guttering", href: "/services/fascias-soffits-guttering" },
    { label: "Pitched Roofs, Slates & Tiles", href: "/services/pitched-roofs-slates-tiles" },
    { label: "Flat Roofs, Felt, EPDM & Fibreglass", href: "/services/flat-roofs-felt-epdm-fibreglass" },
    { label: "Roof Repairs & Maintenance", href: "/services/roof-repairs-maintenance" },
    { label: "Replacement Joists & Rafters", href: "/services/replacement-joists-rafters" },
    { label: "Garage & Extension Roofs", href: "/services/garage-extension-roofs" },
    { label: "Lead Work & Lead Roofs", href: "/services/lead-work-lead-roofs" },
  ];

  useEffect(() => {
    const pathname = window.location.pathname;
    setIsHomePage(pathname === '/');
    setCurrentPath(pathname);
    
    const handlePopState = () => {
      const newPathname = window.location.pathname;
      setIsHomePage(newPathname === '/');
      setCurrentPath(newPathname);
    };
    
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      const heroHeight = window.innerHeight; // Approximate hero section height
      
      if (scrollY > heroHeight * 0.8) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleDocumentClick = (event: MouseEvent) => {
      const target = event.target as HTMLElement;
      if (!target.closest('[data-services-dropdown]')) {
        setIsServicesOpen(false);
      }
    };

    document.addEventListener('click', handleDocumentClick);
    return () => document.removeEventListener('click', handleDocumentClick);
  }, []);

  const handleCallClick = () => {
    trackPhoneCall('navigation_call_button');
  };

  const scrollToSection = (sectionId: string) => {
    trackNavigation(sectionId);
    document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
    setIsMenuOpen(false);
  };

  const handleQuoteClick = () => {
    trackQuoteRequest('navigation_button', []);
    if (isHomePage) {
      scrollToSection("contact-form");
    } else {
      // Navigate to contact page
      window.location.href = "/contact";
    }
  };

  const handleNavClick = (sectionId: string) => {
    if (isHomePage) {
      scrollToSection(sectionId);
    } else {
      // Navigate to homepage and scroll to section
      window.location.href = `/#${sectionId}`;
    }
  };

  const handleServicesClick = () => {
    trackNavigation('services');
    setIsMenuOpen(false);
    window.location.href = "/services";
  };

  const handleServiceLinkClick = (href: string, label: string) => {
    trackNavigation(`service_${label.toLowerCase().replace(/[^a-z0-9]+/g, "_")}`);
    setIsServicesOpen(false);
    setIsMobileServicesOpen(false);
    setIsMenuOpen(false);
    window.location.href = href;
  };

  const handleAboutClick = () => {
    trackNavigation('about');
    setIsMenuOpen(false);
    // Always navigate to about page
    window.location.href = "/about";
  };

  const handleContactClick = () => {
    trackNavigation('contact');
    setIsMenuOpen(false);
    // Always navigate to contact page
    window.location.href = "/contact";
  };

  const handleLocationsClick = () => {
    trackNavigation('locations');
    setIsMenuOpen(false);
    window.location.href = "/locations";
  };

  const navItemsBeforeServices = [
    { label: "Home", onClick: () => handleNavClick("hero"), isLink: false },
    { label: "About", onClick: handleAboutClick, isLink: false },
  ];

  const navItemsAfterServices = [
    { label: "Locations", onClick: handleLocationsClick, isLink: false },
    { label: "Gallery", onClick: () => handleNavClick("gallery"), isLink: false },
    { label: "Contact", onClick: handleContactClick, isLink: false },
  ];

  return (
    <nav className={`fixed top-0 w-full z-50 transition-all duration-300 overflow-hidden ${
      isScrolled 
        ? 'bg-black/95 backdrop-blur-sm border-b border-red-500/40 shadow-lg' 
        : 'bg-black/70 backdrop-blur-sm border-b border-red-500/30'
    }`}>
      <div className="container mx-auto max-w-7xl px-4">
        <div className="flex items-center justify-between h-20 md:h-24 lg:h-28">
          {/* Logo */}
          <a 
            href="/"
            className="flex items-center cursor-pointer hover:opacity-80 transition-opacity"
            onClick={(e) => {
              e.preventDefault();
              trackNavigation('logo');
              window.location.href = '/';
            }}
          >
            <div className="w-20 h-20 md:w-28 md:h-28 lg:w-32 lg:h-32">
              <LazyImage
                src="/Logo/icroofing-removebg-preview.png"
                alt="IC Roofing & Property Maintenance logo"
                className="w-full h-full object-contain drop-shadow-[0_4px_8px_rgba(255,0,0,0.35)]"
              />
            </div>
          </a>

          {/* Tablet Navigation */}
          <div className="hidden md:flex lg:hidden items-center space-x-4">
            {navItemsBeforeServices.map((item) => {
              const isActive = 
                (item.label === "Contact" && currentPath.startsWith("/contact")) ||
                (item.label === "About" && currentPath === "/about") ||
                (item.label === "Locations" && currentPath.startsWith("/locations"));
              return (
                <button
                  key={item.label}
                  onClick={item.onClick}
                  className={`transition-colors duration-200 font-medium text-sm uppercase tracking-wide ${
                    isActive 
                      ? "text-red-400" 
                      : "text-white hover:text-red-400"
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
            <div className="relative" data-services-dropdown>
              <button
                onClick={() => setIsServicesOpen((prev) => !prev)}
                className={`flex items-center gap-1 transition-colors duration-200 font-medium text-sm uppercase tracking-wide ${
                  currentPath.startsWith("/services")
                    ? "text-red-400"
                    : "text-white hover:text-red-400"
                }`}
              >
                Services
                <ChevronDown className={`h-4 w-4 transition-transform ${isServicesOpen ? "rotate-180" : ""}`} />
              </button>
              {isServicesOpen && (
                <div className="absolute left-0 top-full mt-3 w-80 rounded-2xl border border-white/10 bg-black/95 p-2 shadow-2xl backdrop-blur-sm">
                  {serviceLinks.map((service) => (
                    <button
                      key={service.href}
                      onClick={() => handleServiceLinkClick(service.href, service.label)}
                      className="block w-full rounded-xl px-4 py-3 text-left text-sm text-white transition-colors hover:bg-white/10 hover:text-red-400"
                    >
                      {service.label}
                    </button>
                  ))}
                </div>
              )}
            </div>
            {navItemsAfterServices.slice(0, 1).map((item) => {
              const isActive = currentPath.startsWith("/locations");
              return (
                <button
                  key={item.label}
                  onClick={item.onClick}
                  className={`transition-colors duration-200 font-medium text-sm uppercase tracking-wide ${
                    isActive ? "text-red-400" : "text-white hover:text-red-400"
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-6">
            {navItemsBeforeServices.map((item) => {
              const isActive = 
                (item.label === "Contact" && currentPath.startsWith("/contact")) ||
                (item.label === "About" && currentPath === "/about") ||
                (item.label === "Locations" && currentPath.startsWith("/locations"));
              return (
                <button
                  key={item.label}
                  onClick={item.onClick}
                  className={`transition-colors duration-200 font-medium uppercase tracking-wide ${
                    isActive 
                      ? "text-red-400" 
                      : "text-white hover:text-red-400"
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
            <div
              className="relative"
              data-services-dropdown
              onMouseEnter={() => setIsServicesOpen(true)}
              onMouseLeave={() => setIsServicesOpen(false)}
            >
              <button
                onClick={() => setIsServicesOpen((prev) => !prev)}
                className={`flex items-center gap-1 transition-colors duration-200 font-medium uppercase tracking-wide ${
                  currentPath.startsWith("/services")
                    ? "text-red-400"
                    : "text-white hover:text-red-400"
                }`}
              >
                Services
                <ChevronDown className={`h-4 w-4 transition-transform ${isServicesOpen ? "rotate-180" : ""}`} />
              </button>
              {isServicesOpen && (
                <div className="absolute left-0 top-full mt-3 max-h-[70vh] w-80 overflow-y-auto rounded-2xl border border-white/10 bg-black/95 p-2 shadow-2xl backdrop-blur-sm">
                  {serviceLinks.map((service) => (
                    <button
                      key={service.href}
                      onClick={() => handleServiceLinkClick(service.href, service.label)}
                      className="block w-full rounded-xl px-4 py-3 text-left text-sm text-white transition-colors hover:bg-white/10 hover:text-red-400"
                    >
                      {service.label}
                    </button>
                  ))}
                </div>
              )}
            </div>
            {navItemsAfterServices.map((item) => {
              const isActive =
                (item.label === "Contact" && currentPath.startsWith("/contact")) ||
                (item.label === "Locations" && currentPath.startsWith("/locations"));
              return (
                <button
                  key={item.label}
                  onClick={item.onClick}
                  className={`transition-colors duration-200 font-medium uppercase tracking-wide ${
                    isActive ? "text-red-400" : "text-white hover:text-red-400"
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>

          {/* Tablet CTA */}
          <div className="hidden md:flex lg:hidden items-center space-x-2">
            <TrackedPhoneLink
              onClick={handleCallClick}
              className="flex items-center gap-2 text-gray-300 hover:text-white bg-transparent hover:bg-transparent p-0"
              renderContent={(phoneText) => (
                <>
                  <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-md">
                    <Phone className="w-5 h-5 text-red-600" />
                  </div>
                  <div className="flex flex-col items-start">
                    <span className="text-xs text-gray-300 font-medium uppercase">Call</span>
                    <span className="text-xl font-bold text-white">{phoneText}</span>
                  </div>
                </>
              )}
            >
            </TrackedPhoneLink>
            <Button
              onClick={handleQuoteClick}
              className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-full font-semibold text-sm uppercase tracking-wide"
            >
              Free Quote
            </Button>
          </div>

          {/* Desktop CTA */}
          <div className="hidden lg:flex items-center space-x-3">
            <TrackedPhoneLink
              onClick={handleCallClick}
              className="flex items-center gap-4 text-gray-300 hover:text-white bg-transparent hover:bg-transparent p-0"
              renderContent={(phoneText) => (
                <>
                  <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-md">
                    <Phone className="w-6 h-6 text-red-600" />
                  </div>
                  <div className="flex flex-col items-start">
                    <span className="text-sm text-gray-300 font-medium uppercase">
                      Call Us Anytime
                    </span>
                    <span className="text-2xl lg:text-3xl font-bold text-white">{phoneText}</span>
                  </div>
                </>
              )}
            >
            </TrackedPhoneLink>
            <Button
              onClick={handleQuoteClick}
              className="bg-red-600 hover:bg-red-700 text-white px-6 py-2 rounded-full font-semibold uppercase tracking-wide"
            >
              Free Quote
            </Button>
          </div>

          {/* Mobile/Tablet Menu Button */}
          <button
            className="lg:hidden p-2"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? (
              <X className="w-6 h-6 text-white" />
            ) : (
              <Menu className="w-6 h-6 text-white" />
            )}
          </button>
        </div>

        {/* Mobile/Tablet Menu */}
        {isMenuOpen && (
          <div className="lg:hidden bg-black border-t border-white/10 shadow-lg">
            <div className="py-4 space-y-4">
              {navItemsBeforeServices.map((item) => {
                const isActive = 
                  (item.label === "Contact" && currentPath.startsWith("/contact")) ||
                  (item.label === "About" && currentPath === "/about") ||
                  (item.label === "Locations" && currentPath.startsWith("/locations"));
                return (
                  <button
                    key={item.label}
                    onClick={item.onClick}
                    className={`block w-full text-left px-4 py-2 hover:bg-white/10 transition-colors duration-200 uppercase tracking-wide ${
                      isActive 
                        ? "text-red-400 bg-white/5" 
                        : "text-white hover:text-red-400"
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
              <div className="px-4">
                <button
                  onClick={() => setIsMobileServicesOpen((prev) => !prev)}
                  className={`flex w-full items-center justify-between px-0 py-2 text-left uppercase tracking-wide transition-colors duration-200 ${
                    currentPath.startsWith("/services")
                      ? "text-red-400"
                      : "text-white hover:text-red-400"
                  }`}
                >
                  <span>Services</span>
                  <ChevronDown className={`h-5 w-5 transition-transform ${isMobileServicesOpen ? "rotate-180" : ""}`} />
                </button>
                {isMobileServicesOpen && (
                  <div className="mt-2 space-y-1 rounded-2xl bg-white/5 p-2">
                    {serviceLinks.map((service) => (
                      <button
                        key={service.href}
                        onClick={() => handleServiceLinkClick(service.href, service.label)}
                        className="block w-full rounded-xl px-3 py-2 text-left text-sm text-white/90 transition-colors hover:bg-white/10 hover:text-red-400"
                      >
                        {service.label}
                      </button>
                    ))}
                  </div>
                )}
              </div>
              {navItemsAfterServices.map((item) => {
                const isActive =
                  (item.label === "Contact" && currentPath.startsWith("/contact")) ||
                  (item.label === "Locations" && currentPath.startsWith("/locations"));
                return (
                  <button
                    key={item.label}
                    onClick={item.onClick}
                    className={`block w-full text-left px-4 py-2 hover:bg-white/10 transition-colors duration-200 uppercase tracking-wide ${
                      isActive ? "text-red-400 bg-white/5" : "text-white hover:text-red-400"
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
              <div className="px-4 pt-4 border-t border-gray-200 space-y-3">
                <TrackedPhoneLink
                  onClick={handleCallClick}
                  className="w-full justify-start flex items-center gap-4 text-gray-700 hover:text-gray-900 bg-transparent hover:bg-transparent p-0"
                  renderContent={(phoneText) => (
                    <>
                      <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-md">
                        <Phone className="w-6 h-6 text-red-600" />
                      </div>
                      <div className="flex flex-col items-start">
                        <span className="text-sm text-gray-300 font-medium uppercase">Call Us Anytime</span>
                        <span className="text-2xl md:text-3xl font-bold text-white">{phoneText}</span>
                      </div>
                    </>
                  )}
                >
                </TrackedPhoneLink>
                <Button
                  onClick={handleQuoteClick}
                  className="w-full bg-red-600 hover:bg-red-700 text-white uppercase tracking-wide"
                >
                  Get Free Quote
                </Button>
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navigation;