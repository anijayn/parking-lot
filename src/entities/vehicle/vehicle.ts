import { VehicleSize } from "../../enums/enums";

export abstract class Vehicle {
  constructor(
    private registration: string,
    private size: VehicleSize,
  ) {}

  getRegistration(): string {
    return this.registration;
  }

  getSize(): VehicleSize {
    return this.size;
  }
}
