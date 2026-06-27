import { ParkingLotBuilder } from "./builders/builder";
import { ParkingLot } from "./entities/parking/lot";
import { Bike } from "./entities/vehicle/bike";
import { Car } from "./entities/vehicle/car";
import { Truck } from "./entities/vehicle/truck";
import { PaymentMode, VehicleSize } from "./enums/enums";

const sleep = (duration: number) =>
  new Promise((resolve) => setTimeout(resolve, duration));

async function main() {
  const parkingLot = ParkingLot.getInstance();

  const builder = new ParkingLotBuilder()
    .addFloor(0)
    .addSpot("0-A", VehicleSize.MEDIUM)
    .addSpot("0-B", VehicleSize.LARGE)
    .addFloor(1)
    .addSpot("1-A", VehicleSize.SMALL)
    .addSpot("1-B", VehicleSize.MEDIUM);

  parkingLot.buildParkingLot(builder);

  // Vehicles arrive and park
  const car = new Car("TN-01-1234");
  const truck = new Truck("TN-02-9999");
  const bike = new Bike("TN-03-5678");

  const carTicket = parkingLot.parkVehicle(car);
  const truckTicket = parkingLot.parkVehicle(truck);
  const bikeTicket = parkingLot.parkVehicle(bike);

  console.log("\n... All vehicles parked\n");

  // Unpark car at 2h
  await sleep(2000);
  if (carTicket) parkingLot.unParkVehicle(carTicket.getId(), PaymentMode.CASH);

  // Unpark truck at 5h
  await sleep(3000);
  if (truckTicket)
    parkingLot.unParkVehicle(truckTicket.getId(), PaymentMode.CARD);

  // Unpark car at 10h
  await sleep(5000);
  if (bikeTicket)
    parkingLot.unParkVehicle(bikeTicket.getId(), PaymentMode.CASH);
}

main();
