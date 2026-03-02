import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { ApiResponse } from '../../models/api-response.model';
import { Train, TrainRegistrationRequest, TrainUpdateRequest } from '../../models/train.model';

const MOCK_TRAINS: Train[] = [
  {
    trainId: 1, trainNumber: 'RC101', trainName: 'Rajdhani Express', trainType: 'EXPRESS',
    originStation: 'Mumbai', destinationStation: 'Delhi', departureTime: '06:00', arrivalTime: '22:00',
    totalSeats: 200, availableSeats: 45, farePerSeat: 1200, travelDurationMinutes: 960,
    isActive: true, seats1AC: 20, seats2AC: 40, seats3AC: 60, seatsSleeper: 80
  },
  {
    trainId: 2, trainNumber: 'RC202', trainName: 'Shatabdi Express', trainType: 'EXPRESS',
    originStation: 'Delhi', destinationStation: 'Agra', departureTime: '08:00', arrivalTime: '10:30',
    totalSeats: 150, availableSeats: 80, farePerSeat: 850, travelDurationMinutes: 150,
    isActive: true, seatsGeneral: 100, seats2AC: 50
  },
  {
    trainId: 3, trainNumber: 'RC303', trainName: 'Duronto Express', trainType: 'EXPRESS',
    originStation: 'Ahmedabad', destinationStation: 'Mumbai', departureTime: '14:00', arrivalTime: '20:30',
    totalSeats: 180, availableSeats: 12, farePerSeat: 1100, travelDurationMinutes: 390,
    isActive: true, seatsSleeper: 120, seats3AC: 60
  },
  {
    trainId: 4, trainNumber: 'RC404', trainName: 'Garib Rath', trainType: 'EXPRESS',
    originStation: 'Pune', destinationStation: 'Bangalore', departureTime: '20:00', arrivalTime: '08:00',
    totalSeats: 250, availableSeats: 130, farePerSeat: 650, travelDurationMinutes: 720,
    isActive: true, seats3AC: 250
  },
  {
    trainId: 5, trainNumber: 'RC505', trainName: 'Jan Shatabdi', trainType: 'LOCAL',
    originStation: 'Chennai', destinationStation: 'Bangalore', departureTime: '07:30', arrivalTime: '11:00',
    totalSeats: 120, availableSeats: 0, farePerSeat: 400, travelDurationMinutes: 210,
    isActive: false, seatsGeneral: 120
  }
];

@Injectable({ providedIn: 'root' })
export class TrainService {

  getAllTrains(): Observable<ApiResponse<Train[]>> {
    return of({ success: true, message: 'OK', data: MOCK_TRAINS });
  }

  getTrainsByRoute(origin: string, destination: string): Observable<ApiResponse<Train[]>> {
    const result = MOCK_TRAINS.filter(
      t => t.originStation.toLowerCase().includes(origin.toLowerCase()) &&
           t.destinationStation.toLowerCase().includes(destination.toLowerCase())
    );
    return of({ success: true, message: 'OK', data: result });
  }

  getTrainsSortedByDeparture(origin: string, destination: string): Observable<ApiResponse<Train[]>> {
    return this.getTrainsByRoute(origin, destination);
  }

  getTrainsWithAvailableSeats(origin: string, destination: string, requiredSeats: number): Observable<ApiResponse<Train[]>> {
    const result = MOCK_TRAINS.filter(
      t => t.originStation.toLowerCase().includes(origin.toLowerCase()) &&
           t.destinationStation.toLowerCase().includes(destination.toLowerCase()) &&
           t.availableSeats >= requiredSeats
    );
    return of({ success: true, message: 'OK', data: result });
  }

  getTrainByNumber(trainNumber: string): Observable<ApiResponse<Train>> {
    return of({ success: true, message: 'OK', data: MOCK_TRAINS.find(t => t.trainNumber === trainNumber)! });
  }

  registerTrain(request: TrainRegistrationRequest): Observable<ApiResponse<Train>> {
    const newTrain: Train = {
      trainId: Date.now(),
      trainNumber: request.trainNumber,
      trainName: request.trainName,
      trainType: request.trainType as 'EXPRESS' | 'LOCAL',
      originStation: request.originStation,
      destinationStation: request.destinationStation,
      intermediateStops: request.intermediateStops,
      departureTime: request.departureTime,
      arrivalTime: request.arrivalTime,
      totalSeats: request.totalSeats,
      availableSeats: request.totalSeats,
      farePerSeat: request.farePerSeat,
      travelDurationMinutes: request.travelDurationMinutes,
      isActive: true,
      seats1AC: request.seats1AC,
      seats2AC: request.seats2AC,
      seats3AC: request.seats3AC,
      seatsSleeper: request.seatsSleeper,
      seatsGeneral: request.seatsGeneral
    };
    MOCK_TRAINS.push(newTrain);
    return of({ success: true, message: 'Train registered!', data: newTrain });
  }

  updateTrain(trainNumber: string, request: TrainUpdateRequest): Observable<ApiResponse<Train>> {
    const idx = MOCK_TRAINS.findIndex(t => t.trainNumber === trainNumber);
    if (idx > -1) Object.assign(MOCK_TRAINS[idx], request);
    return of({ success: true, message: 'Train updated!', data: MOCK_TRAINS[idx] });
  }

  deleteTrain(trainNumber: string): Observable<ApiResponse<void>> {
    const idx = MOCK_TRAINS.findIndex(t => t.trainNumber === trainNumber);
    if (idx > -1) MOCK_TRAINS.splice(idx, 1);
    return of({ success: true, message: 'Train deleted!', data: undefined });
  }
}
