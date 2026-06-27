import { VehicleSize } from "../../enums/enums";
import { Vehicle } from "./vehicle";

export class Car extends Vehicle {
  constructor(registration: string) {
    super(registration, VehicleSize.MEDIUM);
  }
}
