import { VehichleType } from "../enums/VehichleType";
import { Vehicle } from "../mobility/Vehichle";
import { IElectricVehicle } from "../interfaces/IElectricVehicle";

export class ElectricCar extends Vehicle {
    
    constructor(registrationNumber: string, color: string) {
        super(registrationNumber, color, VehichleType.ELECTRIC_CAR);
    }

    charge(): void {
        console.log("Charging Electric Car");
    }

    getBatteryLevel(): number {
        return 100;
    }
}