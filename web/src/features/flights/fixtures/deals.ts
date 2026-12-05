/**
 * Mock popular destination deals and promotional routes.
 */

export interface PopularDeal {
  id: string;
  origin: { iata: string; cityName: string; countryName: string };
  destination: { iata: string; cityName: string; countryName: string; imageUrl: string };
  price: number;
  currency?: string;
  departureDate: string;
  returnDate: string;
  carrier: { name: string; iata: string; logoUrl?: string };
  isDirect: boolean;
  tag?: string;
}

export const POPULAR_DEALS: PopularDeal[] = [
  {
    id: "deal_1",
    origin: { iata: "BOM", cityName: "Mumbai", countryName: "India" },
    destination: {
      iata: "DXB",
      cityName: "Dubai",
      countryName: "United Arab Emirates",
      imageUrl: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=800&q=80",
    },
    price: 18500,
    currency: "INR",
    departureDate: "2026-11-12",
    returnDate: "2026-11-19",
    carrier: { name: "Emirates", iata: "EK" },
    isDirect: true,
    tag: "Trending",
  },
  {
    id: "deal_2",
    origin: { iata: "DEL", cityName: "New Delhi", countryName: "India" },
    destination: {
      iata: "LHR",
      cityName: "London",
      countryName: "United Kingdom",
      imageUrl: "https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?auto=format&fit=crop&w=800&q=80",
    },
    price: 42900,
    currency: "INR",
    departureDate: "2026-11-18",
    returnDate: "2026-11-25",
    carrier: { name: "Air India", iata: "AI" },
    isDirect: true,
    tag: "Popular",
  },
  {
    id: "deal_3",
    origin: { iata: "DEL", cityName: "New Delhi", countryName: "India" },
    destination: {
      iata: "BKK",
      cityName: "Bangkok",
      countryName: "Thailand",
      imageUrl: "https://images.unsplash.com/photo-1508009603885-50cf7c579365?auto=format&fit=crop&w=800&q=80",
    },
    price: 14200,
    currency: "INR",
    departureDate: "2026-12-02",
    returnDate: "2026-12-14",
    carrier: { name: "IndiGo", iata: "6E" },
    isDirect: true,
    tag: "Top Rated",
  },
  {
    id: "deal_4",
    origin: { iata: "BOM", cityName: "Mumbai", countryName: "India" },
    destination: {
      iata: "GOI",
      cityName: "Goa",
      countryName: "India",
      imageUrl: "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?auto=format&fit=crop&w=800&q=80",
    },
    price: 3499,
    currency: "INR",
    departureDate: "2026-11-05",
    returnDate: "2026-11-08",
    carrier: { name: "IndiGo", iata: "6E" },
    isDirect: true,
    tag: "Weekend Getaway",
  },
  {
    id: "deal_5",
    origin: { iata: "BLR", cityName: "Bengaluru", countryName: "India" },
    destination: {
      iata: "SIN",
      cityName: "Singapore",
      countryName: "Singapore",
      imageUrl: "https://images.unsplash.com/photo-1525625293386-3f8f99389edd?auto=format&fit=crop&w=800&q=80",
    },
    price: 16800,
    currency: "INR",
    departureDate: "2026-11-22",
    returnDate: "2026-12-04",
    carrier: { name: "Singapore Airlines", iata: "SQ" },
    isDirect: true,
    tag: "Great Value",
  },
  {
    id: "deal_6",
    origin: { iata: "DEL", cityName: "New Delhi", countryName: "India" },
    destination: {
      iata: "DXB",
      cityName: "Dubai",
      countryName: "United Arab Emirates",
      imageUrl: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=800&q=80",
    },
    price: 17400,
    currency: "INR",
    departureDate: "2026-11-10",
    returnDate: "2026-11-14",
    carrier: { name: "SpiceJet", iata: "SG" },
    isDirect: true,
    tag: "Budget Choice",
  },
  {
    id: "deal_7",
    origin: { iata: "DEL", cityName: "New Delhi", countryName: "India" },
    destination: {
      iata: "SXR",
      cityName: "Srinagar",
      countryName: "India",
      imageUrl: "https://images.unsplash.com/photo-1595815771614-ade9d652a65d?auto=format&fit=crop&w=800&q=80",
    },
    price: 4890,
    currency: "INR",
    departureDate: "2026-11-15",
    returnDate: "2026-11-20",
    carrier: { name: "SpiceJet", iata: "SG" },
    isDirect: true,
    tag: "Scenic Escape",
  },
  {
    id: "deal_8",
    origin: { iata: "BOM", cityName: "Mumbai", countryName: "India" },
    destination: {
      iata: "COK",
      cityName: "Kochi",
      countryName: "India",
      imageUrl: "https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?auto=format&fit=crop&w=800&q=80",
    },
    price: 3950,
    currency: "INR",
    departureDate: "2026-11-25",
    returnDate: "2026-11-30",
    carrier: { name: "Akasa Air", iata: "QP" },
    isDirect: true,
    tag: "Coastal Calm",
  },
];
