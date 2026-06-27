import { ParkingTicket } from "../../entities/parking/ticket";

export interface FeeStrategy {
  calculateFee(ticket: ParkingTicket): number;
}
