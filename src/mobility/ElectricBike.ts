import { Vehicle } from "../mobility/Vehichle";
import { VehichleType } from "../enums/VehichleType";
import {IElectricVehicle} from "../interfaces/IElectricVehicle"

export class ElectricBike extends Vehicle implements IElectricVehicle{

    constructor(registrationNumber: string, color: string) {
        super(registrationNumber, color, VehichleType.ELECTRIC_BIKE);
    }

    charge(): void {
        console.log("Charging Electric Bike");
    }

    getBatteryLevel(): number {
        return 100;
    }

    
}