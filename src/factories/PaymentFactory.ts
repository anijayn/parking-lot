import { PaymentMode } from "../enums/enums";
import { CashPaymentStrategy } from "../strategies/payment/cash";
import { CardPaymentStrategy } from "../strategies/payment/card";
import { PaymentStrategy } from "../strategies/payment/payment";

export class PaymentFactory {
  static getPaymentStrategy(mode: PaymentMode): PaymentStrategy {
    switch (mode) {
      case PaymentMode.CARD:
        return new CardPaymentStrategy();
      case PaymentMode.CASH:
        return new CashPaymentStrategy();
      default:
        throw new Error(`Unsupported payment mode: ${mode}`);
    }
  }
}
