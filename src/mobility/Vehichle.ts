import { VehichleType } from "../enums/VehichleType";

export abstract class Vehicle {
    
    private registrationNumber: string;
    private color: string;
    private vehichleType: VehichleType;

    constructor(registrationNumber: string, color: string, vehichleType: VehichleType) {
        this.registrationNumber = registrationNumber;
        this.color = color;
        this.vehichleType = vehichleType;
    }

    setRegisterationNumber(registrationNumber: string) {
        this.registrationNumber = registrationNumber;
    }

    setColor(color: string){
        this.color = color;
    }

    getColor() : string{
        return this.color;
    }

    getRegistrationNumber() : string {
        return this.registrationNumber;
    }

    getVehicleType() : VehichleType {
        return this.vehichleType;
    }
}