import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import LazyImage from "@/components/LazyImage";
import { trackServiceClick } from "@/utils/analytics";
import { SERVICES } from "@/utils/services";

const ServicesAlternating = () => {
  const handleLearnMoreClick = (serviceSlug: string, serviceTitle: string) => {
    trackServiceClick(serviceTitle, 'services_page');
    window.location.href = `/services/${serviceSlug}`;
  };

  return (
    <section id="services" className="py-20 px-4 bg-gradient-to-b from-background to-[hsl(var(--muted))]">
      <div className="container mx-auto max-w-7xl">
        <div className="text-left mb-16">
          <div className="flex items-center mb-6">
            <h2 className="font-display text-4xl lg:text-5xl font-bold text-[hsl(var(--asphalt-grey))] mr-6">
              OUR SERVICES
            </h2>
            <div className="flex-1 h-px bg-[hsl(var(--asphalt-grey))]"></div>
          </div>
          <p className="text-xl text-[hsl(var(--asphalt-grey))] max-w-3xl">
            Comprehensive roofing services across Ayrshire: new roofs, re-roofs, repairs, flat roofs, chimney work, lead work, pitched roofs, garage and extension roofs, roofline components, and moss removal. All roofing work undertaken.
          </p>
        </div>

        <div className="space-y-16">
          {SERVICES.map((service, index) => {
            const isEven = index % 2 === 0;
            return (
              <article
                key={service.title}
                className="flex flex-col lg:flex-row gap-8 lg:gap-12 items-center"
              >
                {/* Image - Left for even, Right for odd */}
                <div className={`w-full lg:w-1/2 ${isEven ? 'lg:order-1' : 'lg:order-2'}`}>
                  <div className="relative overflow-hidden rounded-2xl shadow-lg">
                    <LazyImage
                      src={service.image}
                      alt={`Professional ${service.title} in Kilmarnock, Ayrshire - IC Roofing services`}
                      className="w-full h-[400px] object-cover"
                    />
                  </div>
                </div>

                {/* Content - Right for even, Left for odd */}
                <div className={`w-full lg:w-1/2 ${isEven ? 'lg:order-2' : 'lg:order-1'}`}>
                  <div className="space-y-6">
                    <h3 className="font-display text-3xl lg:text-4xl font-bold text-[hsl(var(--asphalt-grey))]">
                      {service.title}
                    </h3>
                    <p className="text-lg text-[hsl(var(--asphalt-grey))] opacity-80 leading-relaxed">
                      {service.description}
                    </p>
                    <ul className="space-y-3">
                      {service.features.map((feature) => (
                        <li key={feature} className="flex items-start gap-3 text-[hsl(var(--asphalt-grey))]">
                          <div className="w-2 h-2 bg-blue-600 rounded-full mt-2 flex-shrink-0" />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                    <Button
                      onClick={() => handleLearnMoreClick(service.slug, service.title)}
                      className="bg-gradient-to-r from-blue-500 to-blue-700 hover:from-blue-600 hover:to-blue-800 text-white font-semibold rounded-full px-8 py-6"
                    >
                      Learn More
                      <ArrowRight className="w-4 h-4 ml-2" />
                    </Button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default ServicesAlternating;

