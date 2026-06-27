import { VehicleSize } from "../../enums/enums";
import { Vehicle } from "../vehicle/vehicle";

export class ParkingSpot {
  private isOccupied: boolean = false;
  private parkedVehicle: Vehicle | null = null;

  constructor(
    private spotId: string,
    private size: VehicleSize,
  ) {}

  getSpotId(): string {
    return this.spotId;
  }

  getSize(): VehicleSize {
    return this.size;
  }

  getIsOccupied(): boolean {
    return this.isOccupied;
  }

  getParkedVehicle(): Vehicle | null {
    return this.parkedVehicle;
  }

  canFitVehicle(vehicle: Vehicle): boolean {
    return !this.isOccupied && this.size === vehicle.getSize();
  }

  parkVehicle(vehicle: Vehicle): void {
    this.isOccupied = true;
    this.parkedVehicle = vehicle;
  }

  unParkVehicle(): void {
    this.isOccupied = false;
    this.parkedVehicle = null;
  }
}
