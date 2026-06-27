import { ParkingLotBuilder } from "../../builders/builder";
import { PaymentMode } from "../../enums/enums";
import { PaymentFactory } from "../../factories/PaymentFactory";
import { FeeStrategy } from "../../strategies/fee/fee";
import { FlatRateFeeStrategy } from "../../strategies/fee/flatRate";
import { NearestFirstStrategy } from "../../strategies/parking/nearestFirst";
import { ParkingStrategy } from "../../strategies/parking/parking";
import { PaymentStrategy } from "../../strategies/payment/payment";
import { Vehicle } from "../vehicle/vehicle";
import { ParkingFloor } from "./floor";
import { ParkingTicket } from "./ticket";

export class ParkingLot {
  private static instance: ParkingLot;
  private floors: ParkingFloor[] = [];
  private activeTickets: Map<string, ParkingTicket> = new Map();
  private parkingStrategy: ParkingStrategy;
  private feeStrategy: FeeStrategy;
  constructor() {
    this.parkingStrategy = new NearestFirstStrategy();
    this.feeStrategy = new FlatRateFeeStrategy(10.0);
  }

  public buildParkingLot(builder: ParkingLotBuilder): void {
    this.floors = builder.build();
  }

  public setParkingStrategy(strategy: ParkingStrategy): void {
    this.parkingStrategy = strategy;
  }

  public setFeeStrategy(strategy: FeeStrategy): void {
    this.feeStrategy = strategy;
  }

  public static getInstance(): ParkingLot {
    if (!ParkingLot.instance) {
      ParkingLot.instance = new ParkingLot();
    }
    return ParkingLot.instance;
  }

  private addToActiveTickets(ticket: ParkingTicket) {
    this.activeTickets.set(ticket.getId(), ticket);
  }

  public parkVehicle(vehicle: Vehicle): ParkingTicket | null {
    const spot = this.parkingStrategy.findSpot(vehicle, this.floors);
    if (!spot) {
      console.log(`No spot available for ${vehicle.getRegistration()}`);
      return null;
    }
    spot.parkVehicle(vehicle);
    const ticket = new ParkingTicket(vehicle, spot);
    this.addToActiveTickets(ticket);
    console.log(
      `Vehicle ${vehicle.getRegistration()} parked at spot ${spot.getSpotId()}`,
    );
    return ticket;
  }

  public unParkVehicle(ticketId: string, mode: PaymentMode): void {
    const ticket = this.activeTickets.get(ticketId);
    if (!ticket) {
      throw new Error(`Invalid ticket ID: ${ticketId}`);
    }
    ticket.setEndTimestamp();
    const fees = this.feeStrategy.calculateFee(ticket);
    const paymentStrategy = PaymentFactory.getPaymentStrategy(mode);
    const paymentResult = paymentStrategy.pay(fees, ticket);
    if (!paymentResult) {
      console.log(
        `Payment failed for ${ticket.getParkedVehicle().getRegistration()}`,
      );
    }
    ticket.getParkedSpot().unParkVehicle();
    this.activeTickets.delete(ticketId);
    console.log(
      `Vehicle ${ticket.getParkedVehicle().getRegistration()} unparked successfully.`,
    );
  }

  public getActiveTickets(): Map<string, ParkingTicket> {
    return this.activeTickets;
  }

  public getFloors(): ParkingFloor[] {
    return this.floors;
  }
}
