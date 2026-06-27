import { VehicleSize } from "../../enums/enums";
import { Vehicle } from "./vehicle";

export class Bike extends Vehicle {
  constructor(registration: string) {
    super(registration, VehicleSize.SMALL);
  }
}
