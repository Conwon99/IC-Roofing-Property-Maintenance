import { Button } from "@/components/ui/button";
import { ArrowRight, Phone, Check } from "lucide-react";
import LazyImage from "@/components/LazyImage";
import WhatsAppIcon from "@/components/WhatsAppIcon";
import { trackPhoneCall, trackWhatsAppClick, trackQuoteRequest } from "@/utils/analytics";
import type { Service } from "@/utils/serviceData";
import { SERVICE_CONTENT } from "@/utils/serviceContent";

interface ServiceDetailProps {
  service: Service;
}

const ServiceDetail = ({ service }: ServiceDetailProps) => {
  const handleCallClick = () => {
    trackPhoneCall('service_detail_call_button');
    window.location.href = "tel:+447856094070";
  };

  const handleMessengerClick = () => {
    trackWhatsAppClick('service_detail_whatsapp_button');
    window.open("https://wa.me/447856094070", "_blank");
  };

  const handleQuoteClick = () => {
    trackQuoteRequest('service_detail_quote_button', [service.title]);
    window.location.href = "/contact";
  };

  const content = SERVICE_CONTENT[service.slug];

  return (
    <section className="py-20 px-4 bg-gradient-to-b from-background to-[hsl(var(--muted))]">
      <div className="container mx-auto max-w-7xl">
        <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
          {/* Image */}
          <div className="order-2 lg:order-1">
            <div className="relative overflow-hidden rounded-2xl shadow-lg">
              <LazyImage
                src={service.image}
                alt={`Professional ${service.title} in Kilmarnock, Ayrshire - IC Roofing services`}
                className="w-full h-[500px] object-cover"
              />
            </div>
          </div>

          {/* Content */}
          <div className="order-1 lg:order-2">
            <h1 className="font-display text-4xl lg:text-5xl font-bold text-[hsl(var(--asphalt-grey))] mb-6">
              {service.title} in Kilmarnock, Ayrshire
            </h1>
            <p className="text-xl text-[hsl(var(--asphalt-grey))] opacity-80 leading-relaxed mb-8">
              {service.description}
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button
                onClick={handleQuoteClick}
                className="bg-gradient-to-r from-red-500 to-red-700 hover:from-red-600 hover:to-red-800 text-white font-semibold rounded-full px-8 py-6"
              >
                Get a Free Quote
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
              <Button
                onClick={handleMessengerClick}
                variant="outline"
                className="border-2 border-green-600 text-green-600 hover:bg-green-50 font-semibold rounded-full px-8 py-6"
              >
                <WhatsAppIcon className="w-5 h-5 mr-2" />
                WhatsApp
              </Button>
            </div>
          </div>
        </div>

        {/* Expanded Content */}
        {content && (
          <>
            {/* Introduction */}
            <div className="mb-12">
              <div className="prose prose-lg max-w-none text-[hsl(var(--asphalt-grey))]">
                <p className="text-lg leading-relaxed">
                  {content.introduction}
                </p>
              </div>
            </div>

            {/* Process */}
            <div className="bg-white rounded-2xl shadow-md p-8 lg:p-10 mb-12">
              <h2 className="font-display text-3xl lg:text-4xl font-bold text-[hsl(var(--asphalt-grey))] mb-6">
                Our {service.title} Process
              </h2>
              <div className="prose prose-lg max-w-none text-[hsl(var(--asphalt-grey))]">
                <p className="text-lg leading-relaxed">
                  {content.process}
                </p>
              </div>
            </div>

            {/* Benefits */}
            <div className="bg-card rounded-2xl shadow-md p-8 lg:p-10 mb-12">
              <h2 className="font-display text-3xl lg:text-4xl font-bold text-[hsl(var(--asphalt-grey))] mb-6">
                Benefits of Professional {service.title}
              </h2>
              <div className="prose prose-lg max-w-none text-[hsl(var(--asphalt-grey))]">
                <p className="text-lg leading-relaxed">
                  {content.benefits}
                </p>
              </div>
            </div>

            {/* Common Problems */}
            <div className="bg-white rounded-2xl shadow-md p-8 lg:p-10 mb-12">
              <h2 className="font-display text-3xl lg:text-4xl font-bold text-[hsl(var(--asphalt-grey))] mb-6">
                Common {service.title} Problems We Fix
              </h2>
              <div className="prose prose-lg max-w-none text-[hsl(var(--asphalt-grey))]">
                <p className="text-lg leading-relaxed">
                  {content.commonProblems}
                </p>
              </div>
            </div>

            {/* Local Context */}
            <div className="bg-card rounded-2xl shadow-md p-8 lg:p-10 mb-12">
              <h2 className="font-display text-3xl lg:text-4xl font-bold text-[hsl(var(--asphalt-grey))] mb-6">
                {service.title} in Ayrshire
              </h2>
              <div className="prose prose-lg max-w-none text-[hsl(var(--asphalt-grey))]">
                <p className="text-lg leading-relaxed">
                  {content.localContext}
                </p>
              </div>
            </div>
          </>
        )}

        {/* Features */}
        <div className="bg-card rounded-3xl shadow-lg p-8 lg:p-12 mb-12">
          <h2 className="font-display text-3xl lg:text-4xl font-bold text-[hsl(var(--asphalt-grey))] mb-8">
            What We Offer
          </h2>
          <ul className="grid md:grid-cols-2 gap-6">
            {service.features.map((feature, index) => (
              <li key={index} className="flex items-start gap-3 text-[hsl(var(--asphalt-grey))]">
                <div className="w-2 h-2 bg-red-600 rounded-full mt-2 flex-shrink-0" />
                <span className="text-lg">{feature}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* FAQ */}
        {content && content.faq && (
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
        <div className="bg-gradient-to-r from-red-600 to-red-800 rounded-3xl p-8 lg:p-12 text-center text-white">
          <h2 className="font-display text-3xl lg:text-4xl font-bold mb-4">
            Ready to Get Started?
          </h2>
          <p className="text-xl mb-8 opacity-90">
            Contact us today for a free, no-obligation quote for {service.title.toLowerCase()} in Kilmarnock, Ayrshire
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              onClick={handleQuoteClick}
              className="bg-white text-red-600 hover:bg-gray-100 font-semibold py-4 px-8 rounded-full shadow-lg hover:shadow-xl transition-all duration-300"
            >
              Get a Free Quote
              <ArrowRight className="w-5 h-5 ml-2" />
            </Button>
            <Button
              onClick={handleCallClick}
              variant="outline"
              className="border-2 border-white text-white hover:bg-white/10 font-semibold py-4 px-8 rounded-full transition-colors duration-300"
            >
              <Phone className="w-5 h-5 mr-2" />
              Call 07856 094070
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ServiceDetail;


