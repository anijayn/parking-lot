import { ParkingTicket } from "../../entities/parking/ticket";
import { PaymentMode } from "../../enums/enums";
import { PaymentStrategy } from "./payment";

export class CardPaymentStrategy implements PaymentStrategy {
  pay(fee: number, ticket: ParkingTicket): boolean {
    console.log(
      `Paid $${fee} via payment mode ${PaymentMode.CARD} for ticket: ${ticket.getId()}`,
    );
    return true;
  }
}
