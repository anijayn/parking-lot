# Parking Lot - System design

## Requirements

1. How many floors the parking lot can have?

- It must support multiple parking floors and should be extensible to add more floors in the future.

2. Should the system handle different types of vehicles?

- Yes, it must categorize and accommodate bikes, cars, and trucks.

3. Can a parking spot accommodate any vehicle type?

- No, each parking spot supports only a specific vehicle type.

4. How do we track a vehicle’s session?

- The system must issue a unique ticket upon entry to map the specific vehicle to its assigned spot and record the entry timestamp.

5. Should we support multiple parking strategies?

- Yes, system should be extensible to support multiple ways to assign a parking spot.

6. How is the cost of parking calculated?

- System should support multiple pricing strategies
  - Flat rate (constant value for each hour)
  - Time-based (higher price for peak hours)

7. Should the system support payment and multiple payment methods?

- Yes, system should support payment and multiple payment methods
  - Cash
  - Card

8. Does the parking lot have multiple entries and exits?

- Yes, system should support multiple entries of vehicles through different gates
- No same spot should be assigned to different vehicles

## Actors

Actors represent the entities (humans or external systems) that interact with the system.

### Possible actors

- Customer/Driver
- Admin
- Parking attendant
- External Payment Gateway

## Core Entities and Responsibilities

Entities are the objects in our system that have:

- State (data/properties they store)
- Behavior (actions they can perform)

How to find Entities?

- Look for nouns in the requirements

Entities in this system:

- ParkingLot
- ParkingFloor
- ParkingSpot
- ParkingTicket
- Vehicle
- Truck
- Car
- Bike

## UML Class Diagram

```mermaid
classDiagram
    class Vehicle {
        <<abstract>>
        - registration: string
        - size: VehicleSize
        + getRegistration()
        + getSize()
    }

    class Car {
    }

    class Bike {
    }

    class Truck {
    }

    class ParkingSpot {
        - spotId: string
        - size: VehicleSize
        - isOccupied: boolean
        - parkedVehicle: Vehicle | null
        + getSpotId()
        + getSize()
        + getIsOccupied()
        + getParkedVehicle()
        + canFitVehicle()
        + parkVehicle()
        + unParkVehicle()
    }

    class ParkingFloor {
        - floorNumber: number
        - spots: ParkingSpot[]
        + getFloorNumber()
        + getSpots()
        + addSpot()
    }

    class ParkingTicket {
        - id: string
        - startTimestamp: number
        - endTimestamp: number | null
        + getId()
        + getParkedSpot()
        + getParkedVehicle()
        + setEndTimestamp()
        + getDurationInHours()
    }

    class ParkingLot {
        - instance: ParkingLot <<static>>
        - floors: ParkingFloor[]
        - activeTickets: Map<string, ParkingTicket>
        - parkingStrategy: ParkingStrategy
        - feeStrategy: FeeStrategy
        + getInstance()
        + buildParkingLot()
        + setParkingStrategy()
        + setFeeStrategy()
        + parkVehicle()
        + unParkVehicle()
        + getActiveTickets()
        + getFloors()
    }

    class ParkingLotBuilder {
        - floors: ParkingFloor[]
        - currentFloor: ParkingFloor | null
        + addFloor()
        + addSpot()
        + build()
    }

    class PaymentFactory {
        + getPaymentStrategy()
    }

    class ParkingStrategy {
        <<interface>>
        + findSpot()
    }

    class FeeStrategy {
        <<interface>>
        + calculateFee()
    }

    class PaymentStrategy {
        <<interface>>
        + pay()
    }

    class NearestFirstStrategy {
        + findSpot()
    }

    class FlatRateFeeStrategy {
        + calculateFee()
    }

    class CashPaymentStrategy {
        + pay()
    }

    class CardPaymentStrategy {
        + pay()
    }

    Vehicle <|-- Car
    Vehicle <|-- Bike
    Vehicle <|-- Truck
    ParkingLot "1" *-- "*" ParkingFloor
    ParkingFloor "1" *-- "*" ParkingSpot
    ParkingTicket --> Vehicle
    ParkingTicket --> ParkingSpot
    ParkingLot "1" *-- ParkingTicket : activeTickets
    ParkingLot --> ParkingStrategy
    ParkingLot --> FeeStrategy
    ParkingLot --> ParkingLotBuilder
    ParkingStrategy <|.. NearestFirstStrategy
    FeeStrategy <|.. FlatRateFeeStrategy
    PaymentStrategy <|.. CashPaymentStrategy
    PaymentStrategy <|.. CardPaymentStrategy
    PaymentFactory --> PaymentStrategy : creates
```

## Solution

### Patterns Used

| Pattern        | Where Used          | Why                                         |
| -------------- | ------------------- | ------------------------------------------- |
| Singleton      | ParkingLot          | ensures one system instance exists          |
| Strategy       | Parking/Fee/Payment | swap algorithms without changing core logic |
| Builder        | ParkingLotBuilder   | fluent and safe lot setup by admin          |
| Factory        | PaymentFactory      | centralizes payment strategy creation       |
| Abstract Class | Vehicle             | shared contract for Car, Bike, Truck        |

### Coding Order

Always code bottom-up: enums first, then models, then strategy interfaces and implementations, then factories, then builder, and finally ParkingLot, since each layer depends only on what is below it.

### Key Design Decisions

- Vehicle is abstract so Car/Bike/Truck share a common type used by ParkingSpot.
- ParkingStrategy and FeeStrategy are interfaces so new algorithms can be added without touching ParkingLot.
- VehicleFactory was intentionally omitted as a direct `new Car()` is simpler and the factory added no value.
- Builder returns `ParkingFloor[]` and does not reference ParkingLot directly to avoid circular dependency.
- unParkVehicle accepts a ticket ID rather than a ticket instance to model the real world boundary where a driver hands over a physical ticket at the exit gate.
