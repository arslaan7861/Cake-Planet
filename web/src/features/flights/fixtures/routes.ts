/**
 * Mock data fixtures for SEO route landing pages.
 */

export interface RouteDetailFixture {
  from: { iata: string; cityName: string; airportName: string; countryName: string };
  to: { iata: string; cityName: string; airportName: string; countryName: string };
  distanceKm: number;
  averageFlightTime: string;
  cheapestMonth: string;
  directAirlines: Array<{ name: string; iata: string; weeklyFlights: number }>;
  monthlyPrices: Array<{ month: string; price: number; isCheapest?: boolean }>;
  faqs: Array<{ question: string; answer: string }>;
}

export const ROUTE_FIXTURES: Record<string, RouteDetailFixture> = {
  "delhi-to-mumbai": {
    from: { iata: "DEL", cityName: "New Delhi", airportName: "Indira Gandhi International", countryName: "India" },
    to: { iata: "BOM", cityName: "Mumbai", airportName: "Chhatrapati Shivaji Maharaj Intl", countryName: "India" },
    distanceKm: 1150,
    averageFlightTime: "2h 10m",
    cheapestMonth: "November",
    directAirlines: [
      { name: "IndiGo", iata: "6E", weeklyFlights: 112 },
      { name: "Air India", iata: "AI", weeklyFlights: 84 },
      { name: "Akasa Air", iata: "QP", weeklyFlights: 28 },
      { name: "SpiceJet", iata: "SG", weeklyFlights: 21 },
    ],
    monthlyPrices: [
      { month: "Oct", price: 3850 },
      { month: "Nov", price: 3499, isCheapest: true },
      { month: "Dec", price: 5200 },
      { month: "Jan", price: 3750 },
      { month: "Feb", price: 3600 },
      { month: "Mar", price: 3900 },
    ],
    faqs: [
      {
        question: "How long is a direct flight from New Delhi to Mumbai?",
        answer: "A direct flight from Indira Gandhi International Airport (DEL) to Mumbai (BOM) takes approximately 2 hours and 10 minutes.",
      },
      {
        question: "Which airlines operate nonstop flights between Delhi and Mumbai?",
        answer: "IndiGo, Air India, Akasa Air, and SpiceJet operate multiple daily nonstop flights between Delhi and Mumbai.",
      },
      {
        question: "What is the best time to book cheap flights from Delhi to Mumbai?",
        answer: "Booking 3 to 4 weeks in advance generally secures the lowest fares, starting from ₹3,499 one-way.",
      },
    ],
  },
  "mumbai-to-goa": {
    from: { iata: "BOM", cityName: "Mumbai", airportName: "Chhatrapati Shivaji Maharaj Intl", countryName: "India" },
    to: { iata: "GOI", cityName: "Goa", airportName: "Manohar Intl / Dabolim Airport", countryName: "India" },
    distanceKm: 440,
    averageFlightTime: "1h 15m",
    cheapestMonth: "November",
    directAirlines: [
      { name: "IndiGo", iata: "6E", weeklyFlights: 70 },
      { name: "Air India", iata: "AI", weeklyFlights: 35 },
      { name: "Akasa Air", iata: "QP", weeklyFlights: 21 },
    ],
    monthlyPrices: [
      { month: "Oct", price: 3200 },
      { month: "Nov", price: 2899, isCheapest: true },
      { month: "Dec", price: 6400 },
      { month: "Jan", price: 3400 },
      { month: "Feb", price: 3100 },
      { month: "Mar", price: 2950 },
    ],
    faqs: [
      {
        question: "How long is the flight from Mumbai to Goa?",
        answer: "Direct nonstop flights from Mumbai (BOM) to Goa (GOI/GOX) take just 1 hour and 15 minutes.",
      },
      {
        question: "Which airlines offer direct flights to Goa from Mumbai?",
        answer: "IndiGo, Air India, and Akasa Air operate frequent direct daily connections to both Dabolim (GOI) and Mopa (GOX).",
      },
    ],
  },
  "delhi-to-bangalore": {
    from: { iata: "DEL", cityName: "New Delhi", airportName: "Indira Gandhi International", countryName: "India" },
    to: { iata: "BLR", cityName: "Bengaluru", airportName: "Kempegowda International Airport", countryName: "India" },
    distanceKm: 1740,
    averageFlightTime: "2h 45m",
    cheapestMonth: "November",
    directAirlines: [
      { name: "IndiGo", iata: "6E", weeklyFlights: 98 },
      { name: "Air India", iata: "AI", weeklyFlights: 63 },
      { name: "Akasa Air", iata: "QP", weeklyFlights: 28 },
    ],
    monthlyPrices: [
      { month: "Oct", price: 4600 },
      { month: "Nov", price: 4199, isCheapest: true },
      { month: "Dec", price: 5900 },
      { month: "Jan", price: 4350 },
      { month: "Feb", price: 4200 },
      { month: "Mar", price: 4450 },
    ],
    faqs: [
      {
        question: "What is the flight time between Delhi and Bengaluru?",
        answer: "Nonstop flights between Delhi (DEL) and Bengaluru (BLR) take approximately 2 hours and 45 minutes.",
      },
    ],
  },
  "delhi-to-bengaluru": {
    from: { iata: "DEL", cityName: "New Delhi", airportName: "Indira Gandhi International", countryName: "India" },
    to: { iata: "BLR", cityName: "Bengaluru", airportName: "Kempegowda International Airport", countryName: "India" },
    distanceKm: 1740,
    averageFlightTime: "2h 45m",
    cheapestMonth: "November",
    directAirlines: [
      { name: "IndiGo", iata: "6E", weeklyFlights: 98 },
      { name: "Air India", iata: "AI", weeklyFlights: 63 },
      { name: "Akasa Air", iata: "QP", weeklyFlights: 28 },
    ],
    monthlyPrices: [
      { month: "Oct", price: 4600 },
      { month: "Nov", price: 4199, isCheapest: true },
      { month: "Dec", price: 5900 },
      { month: "Jan", price: 4350 },
      { month: "Feb", price: 4200 },
      { month: "Mar", price: 4450 },
    ],
    faqs: [
      {
        question: "What is the flight time between Delhi and Bengaluru?",
        answer: "Nonstop flights between Delhi (DEL) and Bengaluru (BLR) take approximately 2 hours and 45 minutes.",
      },
    ],
  },
  "delhi-to-dubai": {
    from: { iata: "DEL", cityName: "New Delhi", airportName: "Indira Gandhi International", countryName: "India" },
    to: { iata: "DXB", cityName: "Dubai", airportName: "Dubai International Airport", countryName: "United Arab Emirates" },
    distanceKm: 2180,
    averageFlightTime: "3h 50m",
    cheapestMonth: "November",
    directAirlines: [
      { name: "Emirates", iata: "EK", weeklyFlights: 28 },
      { name: "Air India", iata: "AI", weeklyFlights: 21 },
      { name: "IndiGo", iata: "6E", weeklyFlights: 21 },
      { name: "SpiceJet", iata: "SG", weeklyFlights: 14 },
    ],
    monthlyPrices: [
      { month: "Oct", price: 18200 },
      { month: "Nov", price: 16499, isCheapest: true },
      { month: "Dec", price: 24500 },
      { month: "Jan", price: 17800 },
      { month: "Feb", price: 16900 },
      { month: "Mar", price: 17400 },
    ],
    faqs: [
      {
        question: "How long does a flight from Delhi to Dubai take?",
        answer: "A direct flight from Delhi (DEL) to Dubai (DXB) takes about 3 hours and 50 minutes.",
      },
    ],
  },
  "chennai-to-singapore": {
    from: { iata: "MAA", cityName: "Chennai", airportName: "Chennai International Airport", countryName: "India" },
    to: { iata: "SIN", cityName: "Singapore", airportName: "Singapore Changi Airport", countryName: "Singapore" },
    distanceKm: 2910,
    averageFlightTime: "4h 05m",
    cheapestMonth: "November",
    directAirlines: [
      { name: "Singapore Airlines", iata: "SQ", weeklyFlights: 28 },
      { name: "IndiGo", iata: "6E", weeklyFlights: 14 },
      { name: "Air India Express", iata: "IX", weeklyFlights: 14 },
    ],
    monthlyPrices: [
      { month: "Oct", price: 16500 },
      { month: "Nov", price: 14800, isCheapest: true },
      { month: "Dec", price: 21500 },
      { month: "Jan", price: 15400 },
      { month: "Feb", price: 15100 },
      { month: "Mar", price: 15800 },
    ],
    faqs: [
      {
        question: "How long is the flight from Chennai to Singapore?",
        answer: "A direct flight from Chennai (MAA) to Singapore Changi (SIN) takes approximately 4 hours and 5 minutes.",
      },
    ],
  },
};

export function getRouteFixture(fromSlug: string, toSlug: string): RouteDetailFixture {
  const key = `${fromSlug.toLowerCase()}-to-${toSlug.toLowerCase()}`;
  if (ROUTE_FIXTURES[key]) return ROUTE_FIXTURES[key];

  // Dynamic fallback for any other route pair
  return {
    from: {
      iata: fromSlug.slice(0, 3).toUpperCase(),
      cityName: fromSlug.charAt(0).toUpperCase() + fromSlug.slice(1),
      airportName: `${fromSlug.toUpperCase()} Airport`,
      countryName: "India",
    },
    to: {
      iata: toSlug.slice(0, 3).toUpperCase(),
      cityName: toSlug.charAt(0).toUpperCase() + toSlug.slice(1),
      airportName: `${toSlug.toUpperCase()} Airport`,
      countryName: "Destination",
    },
    distanceKm: 1450,
    averageFlightTime: "2h 15m",
    cheapestMonth: "November",
    directAirlines: [
      { name: "IndiGo", iata: "6E", weeklyFlights: 28 },
      { name: "Air India", iata: "AI", weeklyFlights: 14 },
      { name: "Akasa Air", iata: "QP", weeklyFlights: 7 },
    ],
    monthlyPrices: [
      { month: "Nov", price: 3499, isCheapest: true },
      { month: "Dec", price: 5200 },
      { month: "Jan", price: 3800 },
      { month: "Feb", price: 3650 },
    ],
    faqs: [
      {
        question: `How many flights operate between ${fromSlug} and ${toSlug}?`,
        answer: `Multiple airlines operate scheduled direct and connecting flights between ${fromSlug} and ${toSlug} throughout the week.`,
      },
    ],
  };
}
