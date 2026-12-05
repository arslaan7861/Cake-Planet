export interface FragileInspectionAudit {
  orderId: string;
  riderId: string;
  boxTamperSealIntact: boolean;
  thermalBagChamberTempCelsius: number;
  icePacksPresent: boolean;
  timberBaseLevelChecked: boolean;
  tiltAngleDegrees: number;
  photoProofUrl?: string;
  timestamp: string;
}

export interface RiderLocationPing {
  riderId: string;
  orderId: string;
  latitude: number;
  longitude: number;
  headingDegrees?: number;
  speedKmh?: number;
  timestamp: string;
}
