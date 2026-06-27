import { ParkingFloor } from "../../entities/parking/floor";
import { ParkingSpot } from "../../entities/parking/spot";
import { Vehicle } from "../../entities/vehicle/vehicle";

export interface ParkingStrategy {
  findSpot(vehicle: Vehicle, floors: ParkingFloor[]): ParkingSpot | null;
}
