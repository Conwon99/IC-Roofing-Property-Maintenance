import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { Phone } from "lucide-react";
import LazyImage from "@/components/LazyImage";
import { trackPhoneCall, trackQuoteRequest, trackFormInteraction } from "@/utils/analytics";
import TrackedPhoneLink from "@/components/TrackedPhoneLink";

const ContactSection = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    postcode: '',
    houseNameOrNumber: '',
    message: ''
  });
  const { toast } = useToast();


  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    try {
      const response = await fetch('https://formspree.io/f/xanpaopz', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          phone: formData.phone,
          postcode: formData.postcode,
          houseNameOrNumber: formData.houseNameOrNumber,
          message: formData.message,
          _subject: 'Free Quote Request from Website'
        }),
      });

      if (response.ok) {
        trackQuoteRequest('contact_form', []);
        trackFormInteraction('quote_form', { status: 'submit_success' });
        
        toast({
          title: "Quote request sent!",
          description: "Thank you for your request. We'll respond within 24 hours.",
        });
        
        setFormData({
          name: '',
          email: '',
          phone: '',
          postcode: '',
          houseNameOrNumber: '',
          message: ''
        });
      } else {
        throw new Error('Failed to send message');
      }
    } catch (error) {
      trackFormInteraction('quote_form', { status: 'submit_error' });
      toast({
        title: "Error sending request",
        description: "Please try again or contact us directly.",
        variant: "destructive",
      });
    }
  };

  const handleCallClick = () => {
    trackPhoneCall('contact_section_call_button');
  };

  return (
    <section id="contact-form" className="pt-8 pb-20 px-4 sm:px-6 lg:px-8 bg-[hsl(var(--muted))] overflow-x-hidden">
      <div className="container mx-auto max-w-6xl w-full">
        <div className="grid lg:grid-cols-2 gap-0 overflow-hidden rounded-2xl border border-white/10 shadow-2xl bg-[#030613]">
          <div className="relative isolate min-h-[320px] sm:min-h-[420px] lg:min-h-[620px]">
            <LazyImage
              src="/Hero/heroj.jpg"
              alt="Roofing property background"
              className="absolute inset-0 h-full w-full object-cover z-0"
            />
            <div className="absolute inset-0 z-10 bg-gradient-to-r from-black/85 via-black/72 to-black/45"></div>
            <div className="absolute inset-0 z-20 flex flex-col justify-start lg:justify-center items-start p-6 sm:p-10 lg:p-12">
              <div className="mt-4 sm:mt-0 rounded-2xl bg-black/45 p-4 sm:p-0 sm:bg-transparent max-w-md">
                <h3 className="font-display text-2xl sm:text-4xl lg:text-5xl font-bold text-white leading-tight max-w-md mb-5 sm:mb-6 drop-shadow-[0_4px_14px_rgba(0,0,0,0.65)]">
                  Get in touch for your free, no-obligation quote
                </h3>
                <TrackedPhoneLink
                  onClick={handleCallClick}
                  className="pointer-events-auto inline-flex w-fit items-center gap-3 rounded-full bg-black/60 px-5 py-3 text-white hover:bg-black/75 transition-colors shadow-lg"
                  renderContent={(phoneText) => (
                    <>
                      <span className="flex h-8 w-8 items-center justify-center rounded-full bg-black/35">
                        <Phone className="h-4 w-4" />
                      </span>
                      <span className="font-semibold text-base sm:text-lg">{phoneText}</span>
                    </>
                  )}
                />
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="bg-[#050816] p-4 sm:p-6 lg:p-8 text-left w-full">
            <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                <div>
                  <Label htmlFor="name" className="text-white/75 font-medium text-sm">Name</Label>
                  <Input
                    id="name"
                    value={formData.name}
                    onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
                    placeholder="Name"
                    required
                    className="mt-2 h-12 rounded-xl border-white/10 bg-[#0b1024] text-white placeholder:text-white/30 focus-visible:ring-red-500/70 focus-visible:ring-offset-0"
                  />
                </div>
                <div>
                  <Label htmlFor="phone" className="text-white/75 font-medium text-sm">Phone</Label>
                  <Input
                    id="phone"
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => setFormData(prev => ({ ...prev, phone: e.target.value }))}
                    placeholder="Phone"
                    required
                    className="mt-2 h-12 rounded-xl border-white/10 bg-[#0b1024] text-white placeholder:text-white/30 focus-visible:ring-red-500/70 focus-visible:ring-offset-0"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                <div>
                  <Label htmlFor="email" className="text-white/75 font-medium text-sm">Email</Label>
                  <Input
                    id="email"
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData(prev => ({ ...prev, email: e.target.value }))}
                    placeholder="Email"
                    required
                    className="mt-2 h-12 rounded-xl border-white/10 bg-[#0b1024] text-white placeholder:text-white/30 focus-visible:ring-red-500/70 focus-visible:ring-offset-0"
                  />
                </div>
                <div>
                  <Label htmlFor="postcode" className="text-white/75 font-medium text-sm">Post code</Label>
                  <Input
                    id="postcode"
                    value={formData.postcode}
                    onChange={(e) => setFormData(prev => ({ ...prev, postcode: e.target.value }))}
                    placeholder="Post code"
                    className="mt-2 h-12 rounded-xl border-white/10 bg-[#0b1024] text-white placeholder:text-white/30 focus-visible:ring-red-500/70 focus-visible:ring-offset-0"
                  />
                </div>
              </div>

              <div>
                <Label htmlFor="houseNameOrNumber" className="text-white/75 font-medium text-sm">House number / name</Label>
                <Input
                  id="houseNameOrNumber"
                  value={formData.houseNameOrNumber}
                  onChange={(e) => setFormData(prev => ({ ...prev, houseNameOrNumber: e.target.value }))}
                  placeholder="House number / name"
                  className="mt-2 h-12 rounded-xl border-white/10 bg-[#0b1024] text-white placeholder:text-white/30 focus-visible:ring-red-500/70 focus-visible:ring-offset-0"
                />
              </div>

              <div>
                <Label htmlFor="message" className="text-white/75 font-medium text-sm">Message</Label>
                <Textarea
                  id="message"
                  value={formData.message}
                  onChange={(e) => setFormData(prev => ({ ...prev, message: e.target.value }))}
                  placeholder="Message"
                  className="mt-2 rounded-xl border-white/10 bg-[#0b1024] text-white placeholder:text-white/30 min-h-[120px] sm:min-h-[130px] focus-visible:ring-red-500/70 focus-visible:ring-offset-0"
                />
              </div>

              <p className="text-xs sm:text-sm text-white/45 leading-relaxed flex items-start gap-2">
                <span className="mt-0.5 inline-block h-3.5 w-3.5 rounded-[2px] border border-white/30"></span>
                <span>By submitting this form you agree to be contacted by IC Roofing about your enquiry.</span>
              </p>

              <Button 
                type="submit" 
                className="w-full bg-[#c79a2f] hover:bg-[#b88b25] text-[#0f1220] font-bold py-3 sm:py-4 px-4 sm:px-6 rounded-full transition-colors duration-200 text-sm sm:text-base lg:text-lg"
              >
                Submit
              </Button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;