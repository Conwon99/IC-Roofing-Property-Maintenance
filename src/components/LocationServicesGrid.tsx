import { Button } from "@/components/ui/button";
import { ArrowRight, Check } from "lucide-react";
import { trackServiceClick } from "@/utils/analytics";
import { SERVICES } from "@/utils/serviceData";

type LocationServicesGridProps = {
  location: {
    name: string;
    slug: string;
    serviceAreas: string[];
  };
};

export default function LocationServicesGrid({
  location,
}: LocationServicesGridProps) {
  const nearbyAreas = location.serviceAreas.slice(0, 3).join(", ");

  const handleLearnMoreClick = (serviceSlug: string, serviceTitle: string) => {
    trackServiceClick(serviceTitle, `location_services_grid_${location.slug}`);
    window.location.href = `/locations/${location.slug}/services/${serviceSlug}`;
  };

  return (
    <section className="py-20 px-4 bg-gradient-to-b from-background to-[hsl(var(--muted))]">
      <div className="container mx-auto max-w-7xl">
        <div className="text-left mb-16">
          <div className="flex items-center mb-6">
            <h2 className="font-display text-4xl lg:text-5xl font-bold text-[hsl(var(--asphalt-grey))] mr-6">
              OUR SERVICES IN {location.name.toUpperCase()}
            </h2>
            <div className="flex-1 h-px bg-[hsl(var(--asphalt-grey))]"></div>
          </div>
          <p className="text-xl text-[hsl(var(--asphalt-grey))] max-w-3xl">
            From emergency roof repairs to full re-roofs, we provide trusted roofing
            and property maintenance services across {location.name} and nearby
            areas such as {nearbyAreas}. Free quotes, fast response, and
            craftsmanship you can rely on.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {SERVICES.map((service) => (
            <article
              key={service.title}
              className="group overflow-hidden flex flex-col rounded-3xl bg-card shadow-[var(--shadow-card)] hover:shadow-[var(--shadow-soft)] transition-[var(--transition-smooth)] hover:scale-[1.02] h-full"
            >
              <div className="aspect-[4/3] overflow-hidden">
                <img
                  src={service.image}
                  alt={`Professional ${service.title} in ${location.name} - IC Roofing services`}
                  className="w-full h-full object-cover object-center transition-transform duration-300 group-hover:scale-110"
                />
              </div>

              <div className="p-6 flex flex-col flex-grow">
                <div className="flex-grow">
                  <h3 className="font-display text-2xl font-bold text-[hsl(var(--asphalt-grey))] mb-2">
                    {service.title}
                  </h3>
                  <p className="text-[hsl(var(--asphalt-grey))] opacity-80 mb-4">
                    {service.description} Available throughout {location.name} and
                    surrounding areas.
                  </p>
                  <ul className="space-y-2">
                    {service.features.map((feature) => (
                      <li
                        key={feature}
                        className="flex items-start gap-2 text-sm text-[hsl(var(--asphalt-grey))]"
                      >
                        <div className="w-5 h-5 bg-red-600 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                          <Check className="w-3 h-3 text-white" strokeWidth={3} />
                        </div>
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6">
                  <Button
                    onClick={() => handleLearnMoreClick(service.slug, service.title)}
                    className="w-full bg-gradient-to-r from-red-500 to-red-700 hover:from-red-600 hover:to-red-800 text-white font-semibold rounded-full"
                  >
                    Learn More
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

