import { z } from "zod";

export const cabinClassSchema = z.enum([
  "economy",
  "premium_economy",
  "business",
  "first",
]);

export const sortCriterionSchema = z.enum(["best", "cheapest", "fastest"]);

export const searchFlightsSchema = z.object({
  origin_place_id: z.string().min(1, "Origin is required"),
  destination_place_id: z.string().min(1, "Destination is required"),
  departure_date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "Departure date must be YYYY-MM-DD"),
  return_date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "Return date must be YYYY-MM-DD").optional(),
  cabin_class: cabinClassSchema.default("economy"),
  adults: z.number().int().min(1).max(9).default(1),
  children: z.number().int().min(0).max(8).default(0),
  infants: z.number().int().min(0).max(8).default(0),
  direct_only: z.boolean().default(false),
});

export const pollFlightsFilterSchema = z.object({
  sort: sortCriterionSchema.default("best"),
  page: z.number().int().min(1).default(1),
  page_size: z.number().int().min(1).max(50).default(10),
  stops: z.enum(["direct", "1_stop", "2_plus"]).optional(),
  max_price: z.number().positive().optional(),
  carriers: z.string().optional(),
});

export type SearchFlightsFormValues = z.infer<typeof searchFlightsSchema>;
export type PollFlightsFilterValues = z.infer<typeof pollFlightsFilterSchema>;

export const popularDealSchema = z.object({
  id: z.string(),
  origin: z.object({
    iata: z.string(),
    cityName: z.string(),
    countryName: z.string(),
  }),
  destination: z.object({
    iata: z.string(),
    cityName: z.string(),
    countryName: z.string(),
    imageUrl: z.string(),
  }),
  price: z.number(),
  departureDate: z.string(),
  returnDate: z.string(),
  carrier: z.object({
    name: z.string(),
    iata: z.string(),
    logoUrl: z.string().optional(),
  }),
  isDirect: z.boolean(),
  tag: z.string().optional(),
});

export const routeOverviewSchema = z.object({
  fromPlace: z.object({
    iata: z.string(),
    cityName: z.string(),
    airportName: z.string(),
    countryName: z.string(),
  }),
  toPlace: z.object({
    iata: z.string(),
    cityName: z.string(),
    airportName: z.string(),
    countryName: z.string(),
  }),
  distanceKm: z.number(),
  averageFlightTime: z.string(),
  cheapestMonth: z.string(),
  directAirlines: z.array(
    z.object({
      name: z.string(),
      iata: z.string(),
      weeklyFlights: z.number(),
    })
  ),
  monthlyPrices: z.array(
    z.object({
      month: z.string(),
      price: z.number(),
      isCheapest: z.boolean().optional(),
    })
  ),
  faqs: z.array(
    z.object({
      question: z.string(),
      answer: z.string(),
    })
  ),
});

