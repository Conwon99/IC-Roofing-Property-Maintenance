import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { Phone, Mail, Clock, MapPin, Star } from "lucide-react";
import LazyImage from "@/components/LazyImage";
import { trackPhoneCall, trackQuoteRequest, trackFormInteraction } from "@/utils/analytics";
import TrackedPhoneLink from "@/components/TrackedPhoneLink";

const Hero = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    service: '',
    message: ''
  });
  const { toast } = useToast();

  const serviceOptions = [
    'New Roofs & Re-roofs',
    'Roof Repairs',
    'Emergency Roofing',
    'Chimney & Re-pointing',
    'Moss Removal & Roof Cleaning',
    'Property Maintenance & Fencing',
  ];


  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    try {
      const response = await fetch('https://formspree.io/f/mgvnlora', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          service: formData.service,
          message: formData.message,
          _subject: 'Roofing Quote Request from Website'
        }),
      });

      if (response.ok) {
        // Track successful form submission
        trackQuoteRequest('contact_form', [formData.service]);
        trackFormInteraction('quote_form', 'submit_success');
        
        toast({
          title: "Quote request sent!",
          description: "Thank you for your request. We'll respond within 24 hours.",
        });
        
        // Reset form
        setFormData({
          name: '',
          email: '',
          service: '',
          message: ''
        });
      } else {
        throw new Error('Failed to send message');
      }
    } catch (error) {
      trackFormInteraction('quote_form', 'submit_error');
      toast({
        title: "Error sending request",
        description: "Please try again or contact us directly.",
        variant: "destructive",
      });
    }
  };

  const handleCallClick = () => {
    trackPhoneCall('hero_call_button');
  };

  const handleMessageClick = () => {
    trackQuoteRequest('hero_message_button', []);
    document.getElementById('contact-form')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="hero" className="relative bg-background min-h-screen flex items-center py-20 px-4 pt-32 overflow-hidden w-full">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
          <LazyImage
            src="/Hero/heroj.jpg"
            alt="IC Roofing team completing roof installation"
            className="w-full h-full object-cover object-center"
            loading="eager"
          />
        <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/65 to-black/20"></div>
      </div>
      
      <div className="container mx-auto max-w-7xl relative z-10 px-4 sm:px-6 lg:px-8">
        <div className="flex justify-center lg:justify-between lg:items-end gap-8">
          <div className="max-w-4xl w-full">
          {/* Text Content */}
          <div className="text-left space-y-8">
            <div className="space-y-6">
              
              <p className="uppercase tracking-[0.4em] text-xs sm:text-sm text-red-400 font-semibold px-2">
                Roofing Specialists
              </p>
              <h1 className="font-display font-bold text-3xl sm:text-4xl md:text-5xl lg:text-6xl text-white leading-tight drop-shadow-lg px-2">
                <span className="relative inline-block bg-gradient-to-r from-red-400 to-red-600 bg-clip-text text-transparent">
                  Professional
                  <img 
                    src="/undelrine svg1.svg" 
                    alt="Decorative underline" 
                    className="absolute top-1/2 left-0 w-full h-12 sm:h-16 md:h-20 lg:h-24 object-contain -z-10 max-w-full overflow-hidden"
                  />
                </span>{" "}
                Roofing Services Kilmarnock & Ayrshire
              </h1>
              
              <p className="text-base sm:text-lg text-white/90 font-medium max-w-lg leading-relaxed drop-shadow-md px-2">
                IC Roofing & Property Maintenance delivers reliable roof repairs, new roofs, chimney work, moss removal and emergency call-outs. Local, trusted and always open — we’ve got you covered with fast response times and free quotes.
              </p>
            </div>



            {/* Quick Contact */}
            <div className="pt-4 pb-20 sm:pb-6 lg:pb-0 border-t border-white/20">
              <p className="text-white text-base sm:text-lg font-semibold mb-3 text-left px-2">Message us or call us for a <span className="font-bold text-red-400">FREE QUOTE</span></p>
              <div className="px-2 flex flex-col lg:flex-row lg:items-center gap-4">
                <div className="flex flex-col sm:flex-row sm:flex-nowrap sm:items-center gap-4 w-full lg:w-auto justify-center lg:justify-start">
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
                          <span className="text-sm text-gray-300 font-medium leading-none">Call Us Anytime</span>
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
                      <span className="text-white/90 text-2xl font-bold leading-none">5.0</span>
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
                <span className="text-white/90 text-2xl font-bold leading-none">5.0</span>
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
};

export default Hero;