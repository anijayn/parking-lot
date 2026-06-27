import { randomUUID } from "crypto";
import { Vehicle } from "../vehicle/vehicle";
import { ParkingSpot } from "./spot";

export class ParkingTicket {
  private id: string;
  private startTimestamp: number;
  private endTimestamp: number | null = null;
  constructor(
    private parkedVehicle: Vehicle,
    private parkedSpot: ParkingSpot,
  ) {
    this.id = randomUUID();
    this.startTimestamp = Date.now();
  }

  getId(): string {
    return this.id;
  }

  getParkedSpot(): ParkingSpot {
    return this.parkedSpot;
  }

  getParkedVehicle(): Vehicle {
    return this.parkedVehicle;
  }

  setEndTimestamp(): void {
    this.endTimestamp = Date.now();
  }

  getDurationInHours(): number {
    if (!this.endTimestamp) {
      throw new Error("Vehicle is still parked!");
    }
    return Math.ceil(
      (this.endTimestamp - this.startTimestamp) / 1000, // Simulates a second as hour
    );
  }
}
