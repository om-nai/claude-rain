import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { ApiResponse } from '../../models/api-response.model';
import { Booking, BookingRequest, CancellationRequest } from '../../models/booking.model';

const MOCK_BOOKINGS: Booking[] = [
  {
    bookingId: 101, customerId: 2, trainId: 1, trainNumber: 'RC101', trainName: 'Rajdhani Express',
    originStation: 'Mumbai', destinationStation: 'Delhi', travelDate: '2026-03-10',
    numberOfPassengers: 2, allocatedSeats: 'A1, A2', totalFare: 2400,
    status: 'CONFIRMED', bookingDateTime: '2026-02-15T10:00:00'
  },
  {
    bookingId: 102, customerId: 2, trainId: 2, trainNumber: 'RC202', trainName: 'Shatabdi Express',
    originStation: 'Delhi', destinationStation: 'Agra', travelDate: '2026-03-15',
    numberOfPassengers: 1, allocatedSeats: 'B5', totalFare: 850,
    status: 'CONFIRMED', bookingDateTime: '2026-02-16T11:00:00'
  },
  {
    bookingId: 103, customerId: 2, trainId: 3, trainNumber: 'RC303', trainName: 'Duronto Express',
    originStation: 'Ahmedabad', destinationStation: 'Mumbai', travelDate: '2026-02-20',
    numberOfPassengers: 3, allocatedSeats: 'C1, C2, C3', totalFare: 3600,
    status: 'CANCELLED', bookingDateTime: '2026-02-01T09:00:00', cancellationDateTime: '2026-02-10T14:00:00'
  },
  {
    bookingId: 104, customerId: 2, trainId: 4, trainNumber: 'RC404', trainName: 'Garib Rath',
    originStation: 'Pune', destinationStation: 'Bangalore', travelDate: '2026-03-22',
    numberOfPassengers: 1, allocatedSeats: 'D9', totalFare: 650,
    status: 'PENDING', bookingDateTime: '2026-02-20T08:00:00'
  },
  {
    bookingId: 105, customerId: 1, trainId: 1, trainNumber: 'RC101', trainName: 'Rajdhani Express',
    originStation: 'Mumbai', destinationStation: 'Delhi', travelDate: '2026-03-05',
    numberOfPassengers: 4, allocatedSeats: 'A3, A4, A5, A6', totalFare: 4800,
    status: 'CONFIRMED', bookingDateTime: '2026-02-10T15:00:00'
  }
];

@Injectable({ providedIn: 'root' })
export class BookingService {

  bookTicket(request: BookingRequest): Observable<ApiResponse<Booking>> {
    const newBooking: Booking = {
      bookingId: Date.now(),
      customerId: request.customerId,
      trainId: request.trainId,
      trainNumber: 'RC' + request.trainId,
      trainName: 'Mock Train',
      originStation: request.originStation,
      destinationStation: request.destinationStation,
      travelDate: request.travelDate,
      numberOfPassengers: request.numberOfPassengers,
      allocatedSeats: 'M1, M2',
      totalFare: request.numberOfPassengers * 500,
      status: 'CONFIRMED',
      bookingDateTime: new Date().toISOString()
    };
    MOCK_BOOKINGS.push(newBooking);
    return of({ success: true, message: 'Booking confirmed!', data: newBooking });
  }

  cancelBooking(request: CancellationRequest): Observable<ApiResponse<Booking>> {
    const booking = MOCK_BOOKINGS.find(b => b.bookingId === request.bookingId);
    if (booking) {
      booking.status = 'CANCELLED';
      booking.cancellationDateTime = new Date().toISOString();
    }
    return of({ success: true, message: 'Booking cancelled.', data: booking! });
  }

  getBookingHistory(customerId: number): Observable<ApiResponse<Booking[]>> {
    return of({ success: true, message: 'OK', data: MOCK_BOOKINGS.filter(b => b.customerId === customerId) });
  }

  getBookingById(bookingId: number): Observable<ApiResponse<Booking>> {
    return of({ success: true, message: 'OK', data: MOCK_BOOKINGS.find(b => b.bookingId === bookingId)! });
  }

  getAllBookings(): Observable<ApiResponse<Booking[]>> {
    return of({ success: true, message: 'OK', data: MOCK_BOOKINGS });
  }
}
