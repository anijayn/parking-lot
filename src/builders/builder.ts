import { ParkingFloor } from "../entities/parking/floor";
import { ParkingSpot } from "../entities/parking/spot";
import { VehicleSize } from "../enums/enums";

export class ParkingLotBuilder {
  private floors: ParkingFloor[] = [];
  private currentFloor: ParkingFloor | null = null;

  addFloor(floorNumber: number): this {
    this.currentFloor = new ParkingFloor(floorNumber);
    this.floors.push(this.currentFloor);
    return this;
  }

  addSpot(id: string, size: VehicleSize): this {
    if (!this.currentFloor) {
      throw new Error("Add a new floor first before adding a spot!");
    }
    this.currentFloor.addSpot(new ParkingSpot(id, size));
    return this;
  }

  build(): ParkingFloor[] {
    if (this.floors.length === 0) {
      throw new Error("Add at least one floor before building");
    }
    return this.floors;
  }
}
