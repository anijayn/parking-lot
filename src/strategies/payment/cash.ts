import { ParkingTicket } from "../../entities/parking/ticket";
import { PaymentStrategy } from "./payment";
import { PaymentMode } from "../../enums/enums";

export class CashPaymentStrategy implements PaymentStrategy {
  pay(fee: number, ticket: ParkingTicket): boolean {
    console.log(
      `Paid $${fee} via payment mode ${PaymentMode.CASH} for ticket: ${ticket.getId()}`,
    );
    return true;
  }
}
