import { ParkingSpot } from "./spot";

export class ParkingFloor {
  private spots: ParkingSpot[] = [];
  constructor(private floorNumber: number) {}

  getFloorNumber(): number {
    return this.floorNumber;
  }

  getSpots(): ParkingSpot[] {
    return this.spots;
  }

  addSpot(spot: ParkingSpot): void {
    this.spots.push(spot);
  }
}
