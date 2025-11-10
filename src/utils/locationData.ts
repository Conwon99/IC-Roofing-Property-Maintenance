export type LocationDetail = {
  name: string;
  slug: string;
  description: string;
  serviceAreas: string[];
  commonServiceLocations: string[];
  responseTime: string;
};

export const LOCATIONS: LocationDetail[] = [
  {
    name: "Kilmarnock",
    slug: "kilmarnock",
    description: "When your roof needs attention in Kilmarnock, you need fast, reliable help. IC Roofing & Property Maintenance provides 24/7 emergency roofing services and on-site repairs throughout Kilmarnock and surrounding areas.",
    serviceAreas: ["Kilmarnock", "Hurlford", "Fenwick", "Dalrymple", "Galston", "Newmilns", "Darvel", "Crosshouse", "Riccarton"],
    commonServiceLocations: ["Residential areas", "Town centre properties", "Industrial estates", "Commercial buildings", "Housing estates"],
    responseTime: "Fast response - call for current availability"
  },
  {
    name: "Ayr",
    slug: "ayr",
    description: "Professional roofing services in Ayr, Scotland. IC Roofing provides 24/7 emergency roofing repairs and comprehensive roof maintenance throughout Ayr, Prestwick, and the surrounding coastal areas.",
    serviceAreas: ["Ayr", "Prestwick", "Alloway", "Monkton", "Annanhill", "Heads of Ayr", "Dunure"],
    commonServiceLocations: ["Seafront properties", "Historic town centre", "Residential areas", "Commercial districts", "Coastal properties"],
    responseTime: "Fast response - call for current availability"
  },
  {
    name: "Irvine",
    slug: "irvine",
    description: "Fast, reliable roofing services in Irvine and the surrounding area. Our mobile teams provide 24/7 emergency repairs, new roof installations, and maintenance services for residential and commercial properties.",
    serviceAreas: ["Irvine", "Troon", "Dundonald", "Kilwinning", "Stevenston", "Bourtreehill", "Girdle Toll"],
    commonServiceLocations: ["Town centre", "Harbour area", "Residential estates", "Industrial parks", "Commercial zones"],
    responseTime: "Fast response - call for current availability"
  },
  {
    name: "Troon",
    slug: "troon",
    description: "Expert roofing services in Troon, Ayrshire. IC Roofing delivers quality roof repairs, re-roofs, and emergency call-outs for properties throughout Troon and the surrounding coastal areas.",
    serviceAreas: ["Troon", "Barassie", "Dundonald", "Irvine", "Prestwick", "Monkton"],
    commonServiceLocations: ["Seafront properties", "Golf course areas", "Residential estates", "Harbour area", "Town centre"],
    responseTime: "Fast response - call for current availability"
  },
  {
    name: "Prestwick",
    slug: "prestwick",
    description: "Professional roofing services in Prestwick, Ayrshire. We provide emergency repairs, new roofs, and maintenance services for homes and businesses throughout Prestwick and nearby areas.",
    serviceAreas: ["Prestwick", "Ayr", "Monkton", "Symington", "Alloway", "Heads of Ayr"],
    commonServiceLocations: ["Airport area", "Seafront properties", "Town centre", "Residential areas", "Golf course properties"],
    responseTime: "Fast response - call for current availability"
  },
  {
    name: "Ardrossan",
    slug: "ardrossan",
    description: "Reliable roofing services in Ardrossan and Saltcoats. IC Roofing provides comprehensive roof repairs, re-roofs, and emergency services for properties along the Ayrshire coast.",
    serviceAreas: ["Ardrossan", "Saltcoats", "Seamill", "West Kilbride", "Stevenston", "Portencross"],
    commonServiceLocations: ["Harbour area", "Seafront properties", "Town centre", "Residential estates", "Industrial areas"],
    responseTime: "Fast response - call for current availability"
  },
  {
    name: "Largs",
    slug: "largs",
    description: "Expert roofing services in Largs and the West Coast. Our team provides quality roof repairs, new installations, and emergency call-outs for properties throughout Largs and surrounding areas.",
    serviceAreas: ["Largs", "Fairlie", "Skelmorlie", "Wemyss Bay", "Inverkip", "Millport"],
    commonServiceLocations: ["Seafront properties", "Town centre", "Hillside properties", "Residential areas", "Marina area"],
    responseTime: "Fast response - call for current availability"
  },
  {
    name: "Cumnock",
    slug: "cumnock",
    description: "Professional roofing services in Cumnock and surrounding areas. IC Roofing provides reliable roof repairs, re-roofs, and emergency services for residential and commercial properties.",
    serviceAreas: ["Cumnock", "New Cumnock", "Ochiltree", "Dalmellington", "Muirkirk", "Sorn"],
    commonServiceLocations: ["Town centre", "Residential areas", "Industrial estates", "Rural properties", "Commercial districts"],
    responseTime: "Fast response - call for current availability"
  },
  {
    name: "Maybole",
    slug: "maybole",
    description: "Quality roofing services in Maybole and surrounding areas. We provide comprehensive roof repairs, maintenance, and new installations for properties throughout the area.",
    serviceAreas: ["Maybole", "Girvan", "Dailly", "Kirkmichael", "Straiton", "Barr"],
    commonServiceLocations: ["Town centre", "Historic properties", "Residential areas", "Rural properties", "Commercial buildings"],
    responseTime: "Fast response - call for current availability"
  },
  {
    name: "Girvan",
    slug: "girvan",
    description: "Reliable roofing services in Girvan and the South Ayrshire coast. IC Roofing provides emergency repairs, new roofs, and maintenance services for properties throughout the area.",
    serviceAreas: ["Girvan", "Maybole", "Ballantrae", "Straiton", "Dailly", "Lendalfoot"],
    commonServiceLocations: ["Seafront properties", "Town centre", "Harbour area", "Residential estates", "Rural properties"],
    responseTime: "Fast response - call for current availability"
  }
];

export function getLocationBySlug(slug: string): LocationDetail | undefined {
  return LOCATIONS.find(location => location.slug === slug);
}

export function getAllLocations(): LocationDetail[] {
  return LOCATIONS;
}

