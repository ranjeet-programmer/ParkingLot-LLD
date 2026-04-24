import { Vehicle } from "../mobility/Vehichle";
import { VehichleType } from "../enums/VehichleType";

export class Car extends Vehicle{

    constructor(registrationNumber: string, color: string) {
        super(registrationNumber, color, VehichleType.CAR);
    }
    
}