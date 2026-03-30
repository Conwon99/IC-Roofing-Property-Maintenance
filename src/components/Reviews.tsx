import { Star, ArrowRight } from "lucide-react";
import { trackQuoteRequest } from "@/utils/analytics";

const Reviews = () => {
  const reviews = [
    {
      name: "Kitjoanna Wong",
      location: "Facebook",
      rating: 5,
      text: "Highly recommend. They finished replacing my roof with new tiles within three days. They came early every morning and hard working. Very competitive price with excellent service.",
      service: "New Roof"
    },
    {
      name: "Laura Tannock",
      location: "Facebook",
      rating: 5,
      text: "Ic roofing built my all round 6ft fence for me recently and during the storm my fence hasnt moved an inch... exellent fencers and great for all of your property needs highly reccomend",
      service: "Fencing"
    },
    {
      name: "Jahhneean Porrterr",
      location: "Facebook",
      rating: 5,
      text: "Hassle free, prompt and efficient repair on our roof after the storm! Thanks!",
      service: "Storm Damage Repair"
    }
  ];

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star
        key={i}
        className={`w-5 h-5 ${
          i < rating ? "text-accent fill-current" : "text-muted-foreground/30"
        }`}
      />
    ));
  };

  return (
    <section
      id="reviews"
      className="py-20 px-4 relative overflow-hidden"
      style={{
        backgroundImage: "url(/gallery/j1.jpg)",
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
      }}
    >
      {/* Dark overlay */}
      <div className="absolute inset-0 bg-black/60"></div>
      
      <div className="container mx-auto max-w-7xl relative z-10">
        {/* Header Section */}
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between mb-16">
          <div className="mb-8 lg:mb-0">
            {/* Dark banner */}
            <div className="bg-[hsl(var(--asphalt-grey))] text-white px-6 py-3 rounded-lg mb-4 inline-block">
              <p className="font-semibold text-sm">DISCOVER WHAT OUR CUSTOMERS HAVE TO SAY ABOUT US</p>
            </div>
            
            {/* Main title */}
            <h2 className="font-display font-bold text-6xl lg:text-7xl text-white mb-4">
              REVIEWS
            </h2>
          </div>
          
          {/* Contact button */}
          <a
            href="/contact"
            onClick={() => trackQuoteRequest("reviews_section", [])}
            className="bg-white border-2 border-black text-black px-8 py-4 rounded-lg font-bold text-lg hover:bg-gray-100 transition-colors inline-flex items-center gap-2 w-fit"
          >
            CONTACT US NOW <ArrowRight className="w-5 h-5" />
          </a>
        </div>

        {/* Review Cards */}
        <div className="grid md:grid-cols-1 lg:grid-cols-3 gap-6 mb-12 max-w-6xl mx-auto">
          {reviews.map((review, index) => (
            <div
              key={index}
              className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow text-center"
            >
              <div className="flex justify-center mb-4">
                {renderStars(review.rating)}
              </div>
              
              <blockquote className="text-gray-700 mb-4 leading-relaxed text-sm">
                "{review.text}"
              </blockquote>
              
              <div className="space-y-2">
                <h4 className="font-semibold text-gray-900 text-base">
                  {review.name}
                </h4>
                <p className="text-xs text-gray-500 font-medium">
                  {review.service}
                </p>
                {/* Facebook logo placeholder */}
                <div className="flex items-center justify-center gap-2">
                  <div className="w-6 h-6 bg-blue-600 rounded-full flex items-center justify-center">
                    <span className="text-white text-xs font-bold">f</span>
                  </div>
                  <span className="text-xs text-gray-500">{review.location}</span>
                </div>
              </div>
            </div>
          ))}
        </div>


      </div>
    </section>
  );
};

export default Reviews;