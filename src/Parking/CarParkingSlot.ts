import { ParkingSlot } from "./ParkingSlots";
import { ICarSlot } from "../interfaces/ICarSlot";
import { VehichleType } from "../enums/VehichleType";
import { ParkingFloor } from "./ParkingFloor";


export class CarParkingSlot extends ParkingSlot implements ICarSlot  {


    constructor(slotNumber: number, floor: ParkingFloor) {
        super(slotNumber, floor, [VehichleType.CAR, VehichleType.BIKE]);
    }

    
}