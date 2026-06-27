import { VehicleSize } from "../../enums/enums";
import { Vehicle } from "./vehicle";

export class Truck extends Vehicle {
  constructor(registration: string) {
    super(registration, VehicleSize.LARGE);
  }
}
