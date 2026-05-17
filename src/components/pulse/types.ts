export type Capacity = "low" | "medium" | "high";

export interface Coach {
  id: number;
  capacity: Capacity;
}

export interface TransitArrival {
  line: string;
  destination: string;
  etaMin: number;
  capacity: Capacity;
  coaches: Coach[];
  color: string;
}

export interface MapReport {
  id: string;
  type: string;
  station: string;
  minutesAgo: number;
  x: number;
  y: number;
}
