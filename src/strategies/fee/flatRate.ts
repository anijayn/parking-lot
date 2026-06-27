import { ParkingTicket } from "../../entities/parking/ticket";
import { FeeStrategy } from "./fee";

export class FlatRateFeeStrategy implements FeeStrategy {
  constructor(private rate: number) {}
  calculateFee(ticket: ParkingTicket): number {
    return ticket.getDurationInHours() * this.rate;
  }
}
