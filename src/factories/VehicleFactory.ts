import { VehichleType } from "../enums/VehichleType";
import { Vehicle } from "../mobility/Vehichle";
import { Bike } from "../mobility/Bike";
import { Car } from "../mobility/Car";
import { ElectricBike } from "../mobility/ElectricBike";
import { ElectricCar } from "../mobility/ElectricCar";

// Factory Pattern — centralizes vehicle creation logic
export class VehicleFactory {

    static createVehicle(type: VehichleType, registrationNumber: string, color: string): Vehicle {
        switch (type) {
            case VehichleType.BIKE:
                return new Bike(registrationNumber, color);
            case VehichleType.CAR:
                return new Car(registrationNumber, color);
            case VehichleType.ELECTRIC_BIKE:
                return new ElectricBike(registrationNumber, color);
            case VehichleType.ELECTRIC_CAR:
                return new ElectricCar(registrationNumber, color);
            default:
                throw new Error(`Unsupported vehicle type: ${type}`);
        }
    }
}
