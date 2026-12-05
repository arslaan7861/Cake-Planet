export interface HubLocation {
  id: string;
  city: string;
  name: string;
  hubType: "flagship" | "artisan-kitchen" | "boutique-partner" | "global-suite";
  deliverySpeed: string;
  speedTag: string;
  address: string;
  pincodePrefix: string;
  isOperational: boolean;
  transitTemperature: string;
}

export const DESTINATION_HUBS: HubLocation[] = [
  {
    id: "mumbai-bandra",
    city: "Mumbai",
    name: "Bandra Flagship Kitchen Hub",
    hubType: "flagship",
    deliverySpeed: "45–60m Express",
    speedTag: "Flagship • 60m Express",
    address: "Pali Hill & Turner Rd, Bandra West, Mumbai 400050",
    pincodePrefix: "400",
    isOperational: true,
    transitTemperature: "2°C–4°C",
  },
  {
    id: "delhi-mehrauli",
    city: "Delhi NCR",
    name: "Mehrauli Atelier Kitchen",
    hubType: "artisan-kitchen",
    deliverySpeed: "Same-Day Chilled",
    speedTag: "Artisan Kitchen • Same Day",
    address: "One Style Mile, Mehrauli, New Delhi 110030",
    pincodePrefix: "110",
    isOperational: true,
    transitTemperature: "2°C–4°C",
  },
  {
    id: "bengaluru-indiranagar",
    city: "Bengaluru",
    name: "Indiranagar Atelier Studio",
    hubType: "artisan-kitchen",
    deliverySpeed: "Same-Day Chilled",
    speedTag: "Artisan Kitchen • Same Day",
    address: "100ft Road, Indiranagar, Bengaluru 560038",
    pincodePrefix: "560",
    isOperational: true,
    transitTemperature: "2°C–4°C",
  },
  {
    id: "jaipur-cscheme",
    city: "Jaipur",
    name: "C-Scheme Cold Chain Vault",
    hubType: "boutique-partner",
    deliverySpeed: "Next-Day Cryo",
    speedTag: "Boutique Partner • Next Day",
    address: "Civil Lines / C-Scheme, Jaipur 302001",
    pincodePrefix: "302",
    isOperational: true,
    transitTemperature: "4°C–8°C",
  },
  {
    id: "dubai-difc",
    city: "Dubai",
    name: "DIFC Luxury Gifting Cellar",
    hubType: "global-suite",
    deliverySpeed: "24h Express Air",
    speedTag: "Global Suite • 24h Express",
    address: "Gate Village, DIFC, Dubai, UAE",
    pincodePrefix: "DXB",
    isOperational: true,
    transitTemperature: "Active Cryo Cloche",
  },
  {
    id: "london-mayfair",
    city: "London",
    name: "Mayfair Workshop Partner",
    hubType: "global-suite",
    deliverySpeed: "48h Courier",
    speedTag: "Global Suite • 48h Courier",
    address: "Mount Street, Mayfair, London W1K",
    pincodePrefix: "W1",
    isOperational: true,
    transitTemperature: "Active Cryo Cloche",
  },
];
