import { ParkingFloor } from "../../entities/parking/floor";
import { ParkingSpot } from "../../entities/parking/spot";
import { Vehicle } from "../../entities/vehicle/vehicle";
import { ParkingStrategy } from "./parking";

export class NearestFirstStrategy implements ParkingStrategy {
  findSpot(vehicle: Vehicle, floors: ParkingFloor[]): ParkingSpot | null {
    for (const floor of floors) {
      for (const spot of floor.getSpots()) {
        if (spot.canFitVehicle(vehicle)) return spot;
      }
    }
    return null;
  }
}
