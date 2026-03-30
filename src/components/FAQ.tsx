import { useEffect, useState } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";
import { trackPhoneCall, trackQuoteRequest } from "@/utils/analytics";
import TrackedPhoneLink from "@/components/TrackedPhoneLink";

const FAQ = () => {
  const [openItems, setOpenItems] = useState<number[]>([]);
  const [phoneDisplay, setPhoneDisplay] = useState("07856 094070");

  useEffect(() => {
    setPhoneDisplay("07476 958761");
  }, []);

  const toggleItem = (index: number) => {
    setOpenItems(prev => 
      prev.includes(index) 
        ? prev.filter(item => item !== index)
        : [...prev, index]
    );
  };

  const faqs = [
    {
      question: "What services does IC Roofing & Property Maintenance provide?",
      answer: "We provide professional roofing services including new roofs, re-roofs, roof repairs, emergency roofing, chimney work, re-pointing, moss removal, and property maintenance. Our team specializes in reliable, fast roofing solutions across Kilmarnock, Ayrshire and all of Scotland."
    },
    {
      question: "What areas do you cover?",
      answer: "We're based in Kilmarnock and serve all of Ayrshire and the whole of Scotland. Contact us to confirm coverage for your specific location and discuss your roofing needs."
    },
    {
      question: "Do you offer emergency roofing services?",
      answer: "Yes! We provide 24/7 emergency roofing services. We're always open for urgent calls and can attend same-day for storm damage, leaks, and other roofing emergencies across Scotland."
    },
    {
      question: "What types of roofs do you work on?",
      answer: "We work on all types of roofs including tiled roofs, slated roofs, flat roofs, and more. Our services include new roof installations, complete re-roofs, repairs, and maintenance for both residential and commercial properties."
    },
    {
      question: "Do you provide chimney repairs?",
      answer: "Yes, we specialize in chimney work including repairs, rebuilds, lead flashing, re-pointing, bird comb installation, and cowl fitting. We ensure your chimney is safe, weatherproof, and compliant."
    },
    {
      question: "How quickly can you respond to a roofing emergency?",
      answer: "We aim for same-day attendance for emergency calls. Our team is always available to provide rapid response for urgent roofing problems, temporary weatherproofing, and storm damage repairs."
    },
    {
      question: "How long does a typical roofing project take?",
      answer: "Project duration varies by scope. Minor repairs can be completed in hours or a day, while full re-roofs typically take 2-5 days depending on size. We provide realistic timelines during the quote process and work efficiently to minimize disruption."
    },
    {
      question: "Do you offer free quotes?",
      answer: `Yes, we provide completely free, no-obligation quotes for all our roofing services. You can request a quote by calling ${phoneDisplay}, emailing us at icroofingayrshire@gmail.com, or using our contact form. We'll assess your needs and provide a detailed, transparent quote with no hidden costs.`,
    }
  ];

  return (
    <>
      <section id="faq" className="py-20 px-4 bg-gradient-to-b from-background to-[hsl(var(--muted))] overflow-x-hidden">
        <div className="container mx-auto max-w-4xl">
          <div className="text-center mb-16">
            <h2 className="font-display text-4xl lg:text-5xl font-bold text-[hsl(var(--asphalt-grey))] mb-6">
              Frequently Asked Questions
            </h2>
            <p className="text-xl text-[hsl(var(--asphalt-grey))] max-w-3xl mx-auto">
              Common questions about our roofing services, emergency repairs, chimney work, and property maintenance across Kilmarnock, Ayrshire and Scotland
            </p>
          </div>

          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <div key={index} className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
                <button
                  onClick={() => toggleItem(index)}
                  className="w-full px-6 py-4 text-left flex items-center justify-between hover:bg-gray-50 transition-colors"
                >
                  <h3 className="font-semibold text-lg text-[hsl(var(--asphalt-grey))] pr-4">
                    {faq.question}
                  </h3>
                  {openItems.includes(index) ? (
                    <ChevronUp className="w-5 h-5 text-[hsl(var(--primary-blue))] flex-shrink-0" />
                  ) : (
                    <ChevronDown className="w-5 h-5 text-[hsl(var(--primary-blue))] flex-shrink-0" />
                  )}
                </button>
                
                {openItems.includes(index) && (
                  <div className="px-6 pb-4">
                    <p className="text-[hsl(var(--asphalt-grey))] leading-relaxed">
                      {faq.answer}
                    </p>
                  </div>
                )}
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <p className="text-lg text-[hsl(var(--asphalt-grey))] mb-6">
              Still have questions? We're here to help!
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <TrackedPhoneLink
                onClick={() => trackPhoneCall('faq_section_call_button')}
                className="inline-flex items-center justify-center px-6 py-3 bg-[hsl(var(--primary-blue))] text-white rounded-full font-semibold hover:bg-[hsl(var(--primary-blue))]/90 transition-colors"
                renderContent={(phoneText) => <>Call {phoneText}</>}
              />
              <button
                onClick={() => {
                  trackQuoteRequest('faq_section_quote_button', []);
                  document.getElementById('contact-form')?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="inline-flex items-center justify-center px-6 py-3 border-2 border-[hsl(var(--primary-blue))] text-[hsl(var(--primary-blue))] rounded-full font-semibold hover:bg-[hsl(var(--primary-blue))] hover:text-white transition-colors"
              >
                Get Free Quote
              </button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default FAQ;
