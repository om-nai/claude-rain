export interface Booking {
  bookingId: number;
  customerId: number;
  trainId: number;
  trainNumber: string;
  trainName: string;
  originStation: string;
  destinationStation: string;
  travelDate: string;
  numberOfPassengers: number;
  allocatedSeats: string;
  totalFare: number;
  status: 'CONFIRMED' | 'CANCELLED' | 'PENDING';
  bookingDateTime: string;
  cancellationDateTime?: string;
}

export interface BookingRequest {
  customerId: number;
  trainId: number;
  originStation: string;
  destinationStation: string;
  travelDate: string;
  numberOfPassengers: number;
}

export interface CancellationRequest {
  bookingId: number;
  customerId: number;
}
