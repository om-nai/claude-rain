export interface Train {
  trainId: number;
  trainNumber: string;
  trainName: string;
  trainType: 'EXPRESS' | 'LOCAL';
  originStation: string;
  destinationStation: string;
  intermediateStops?: string;
  departureTime: string;
  arrivalTime: string;
  totalSeats: number;
  availableSeats: number;
  farePerSeat: number;
  travelDurationMinutes: number;
  isActive: boolean;
  seats1AC?: number;
  seats2AC?: number;
  seats3AC?: number;
  seatsSleeper?: number;
  seatsGeneral?: number;
}

export interface TrainRegistrationRequest {
  trainNumber: string;
  trainName: string;
  trainType: string;
  originStation: string;
  destinationStation: string;
  intermediateStops?: string;
  departureTime: string;
  arrivalTime: string;
  totalSeats: number;
  farePerSeat: number;
  travelDurationMinutes: number;
  seats1AC?: number;
  seats2AC?: number;
  seats3AC?: number;
  seatsSleeper?: number;
  seatsGeneral?: number;
}

export interface TrainUpdateRequest {
  trainName?: string;
  trainType?: string;
  originStation?: string;
  destinationStation?: string;
  intermediateStops?: string;
  departureTime?: string;
  arrivalTime?: string;
  totalSeats?: number;
  farePerSeat?: number;
  travelDurationMinutes?: number;
  isActive?: boolean;
  seats1AC?: number;
  seats2AC?: number;
  seats3AC?: number;
  seatsSleeper?: number;
  seatsGeneral?: number;
}

export interface TrainSearchParams {
  origin: string;
  destination: string;
  requiredSeats?: number;
}
