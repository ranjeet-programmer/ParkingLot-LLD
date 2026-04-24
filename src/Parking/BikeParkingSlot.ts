import { ParkingSlot } from "./ParkingSlots";
import { IBikeSlot } from "../interfaces/IBikeSlot";
import { VehichleType } from "../enums/VehichleType";
import { ParkingFloor } from "./ParkingFloor";


export class BikeParkingSlot extends ParkingSlot implements IBikeSlot  {


    constructor(slotNumber: number, floor: ParkingFloor) {
        super(slotNumber, floor, [VehichleType.BIKE]);
    }

    

    
}