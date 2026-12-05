import {
  Agent,
  Carrier,
  FlightSearchPollResponse,
  Itinerary,
  Leg,
  Place,
  Segment,
} from "./types.flights";

/**
 * Resolves a Leg object from the normalized legs lookup table.
 */
export function resolveLeg(
  legId: string,
  legs: Record<string, Leg>
): Leg | undefined {
  return legs[legId];
}

/**
 * Resolves a Segment object from the normalized segments lookup table.
 */
export function resolveSegment(
  segmentId: string,
  segments: Record<string, Segment>
): Segment | undefined {
  return segments[segmentId];
}

/**
 * Resolves a Carrier object from the normalized carriers lookup table.
 */
export function resolveCarrier(
  carrierId: string,
  carriers: Record<string, Carrier>
): Carrier | undefined {
  return carriers[carrierId];
}

/**
 * Resolves a Place object from the normalized places lookup table.
 */
export function resolvePlace(
  placeId: string,
  places: Record<string, Place>
): Place | undefined {
  return places[placeId];
}

/**
 * Resolves an Agent object from the normalized agents lookup table.
 */
export function resolveAgent(
  agentId: string,
  agents: Record<string, Agent>
): Agent | undefined {
  return agents[agentId];
}

/**
 * Formats duration in minutes to human-readable string (e.g., "7h 45m").
 */
export function formatFlightDuration(minutes: number): string {
  const hours = Math.floor(minutes / 60);
  const mins = minutes % 60;
  if (hours === 0) return `${mins}m`;
  if (mins === 0) return `${hours}h`;
  return `${hours}h ${mins}m`;
}

/**
 * Fully denormalizes an itinerary with its associated legs and segments.
 * Safely supports both camelCase and snake_case API payload formats.
 */
export function denormalizeItinerary(
  itinerary: any,
  pollData: any
) {
  if (!itinerary || !pollData) return null;

  const legIds: string[] = itinerary.legIds || itinerary.leg_ids || [];
  const pricingOptions: any[] = itinerary.pricingOptions || itinerary.pricing_options || [];
  const legs = pollData.legs || {};
  const segments = pollData.segments || {};
  const places = pollData.places || {};
  const carriers = pollData.carriers || {};
  const agents = pollData.agents || {};

  const resolvedLegs = legIds
    .map((legId) => {
      const leg = legs[legId];
      if (!leg) return null;

      const segIds: string[] = leg.segmentIds || leg.segment_ids || [];
      const resolvedSegments = segIds
        .map((segId) => {
          const seg = segments[segId];
          if (!seg) return null;

          const origId = seg.originPlaceId || seg.origin_place_id;
          const destId = seg.destinationPlaceId || seg.destination_place_id;
          const mCarrierId = seg.marketingCarrierId || seg.marketing_carrier_id;
          const oCarrierId = seg.operatingCarrierId || seg.operating_carrier_id;

          return {
            ...seg,
            departureTime: seg.departureTime || seg.departure_time,
            arrivalTime: seg.arrivalTime || seg.arrival_time,
            durationMinutes: seg.durationMinutes || seg.duration_minutes,
            marketingFlightNumber: seg.marketingFlightNumber || seg.marketing_flight_number,
            aircraftType: seg.aircraftType || seg.aircraft_type,
            cabinClass: seg.cabinClass || seg.cabin_class,
            origin: places[origId] ? {
              name: places[origId].name,
              cityName: places[origId].cityName || places[origId].city_name || places[origId].name,
              iata: places[origId].iata,
            } : undefined,
            destination: places[destId] ? {
              name: places[destId].name,
              cityName: places[destId].cityName || places[destId].city_name || places[destId].name,
              iata: places[destId].iata,
            } : undefined,
            marketingCarrier: carriers[mCarrierId] ? {
              name: carriers[mCarrierId].name,
              logoUrl: carriers[mCarrierId].logoUrl || carriers[mCarrierId].logo_url,
              iata: carriers[mCarrierId].iata,
            } : undefined,
            operatingCarrier: carriers[oCarrierId] ? {
              name: carriers[oCarrierId].name,
              logoUrl: carriers[oCarrierId].logoUrl || carriers[oCarrierId].logo_url,
              iata: carriers[oCarrierId].iata,
            } : undefined,
          };
        })
        .filter(Boolean);

      const legOrigId = leg.originPlaceId || leg.origin_place_id;
      const legDestId = leg.destinationPlaceId || leg.destination_place_id;
      const carrierIds: string[] = leg.carrierIds || leg.carrier_ids || [];

      return {
        ...leg,
        departureTime: leg.departureTime || leg.departure_time,
        arrivalTime: leg.arrivalTime || leg.arrival_time,
        durationMinutes: leg.durationMinutes || leg.duration_minutes,
        stopCount: leg.stopCount ?? leg.stop_count ?? 0,
        layoverDurations: leg.layoverDurations || leg.layover_durations || [],
        origin: places[legOrigId] ? {
          name: places[legOrigId].name,
          cityName: places[legOrigId].cityName || places[legOrigId].city_name || places[legOrigId].name,
          iata: places[legOrigId].iata,
        } : undefined,
        destination: places[legDestId] ? {
          name: places[legDestId].name,
          cityName: places[legDestId].cityName || places[legDestId].city_name || places[legDestId].name,
          iata: places[legDestId].iata,
        } : undefined,
        carriers: carrierIds.map((cId) => carriers[cId]).filter(Boolean),
        segments: resolvedSegments,
      };
    })
    .filter(Boolean);

  const resolvedPricing = pricingOptions.map((opt) => {
    const agentId = opt.agentId || opt.agent_id;
    return {
      ...opt,
      agentId,
      price: opt.price,
      currency: opt.currency || "USD",
      deepLink: opt.deepLink || opt.deep_link,
      baggageAllowance: {
        cabinBagIncluded: opt.baggageAllowance?.cabinBagIncluded ?? opt.baggage_allowance?.cabin_bag ?? true,
        checkedBagIncluded: opt.baggageAllowance?.checkedBagIncluded ?? opt.baggage_allowance?.checked_bag_included ?? false,
      },
      agent: agents[agentId] ? {
        name: agents[agentId].name,
        rating: agents[agentId].rating,
        isDirect: agents[agentId].isDirect ?? agents[agentId].is_direct ?? false,
        logoUrl: agents[agentId].logo_url || agents[agentId].logoUrl,
      } : undefined,
    };
  });

  return {
    ...itinerary,
    id: itinerary.id,
    cheapestPrice: itinerary.cheapestPrice ?? itinerary.cheapest_price,
    fastestDuration: itinerary.fastestDuration ?? itinerary.fastest_duration,
    bestScore: itinerary.bestScore ?? itinerary.best_score,
    isEcoFriendly: itinerary.isEcoFriendly ?? itinerary.is_eco_friendly ?? false,
    co2EmissionsKg: itinerary.co2EmissionsKg ?? itinerary.co2_emissions_kg,
    co2SavingsPct: itinerary.co2SavingsPct ?? itinerary.co2_savings_pct,
    legs: resolvedLegs,
    pricingOptions: resolvedPricing,
  };
}
