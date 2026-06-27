import { ParkingTicket } from "../../entities/parking/ticket";

export interface PaymentStrategy {
  pay(fee: number, ticket: ParkingTicket): boolean;
}
