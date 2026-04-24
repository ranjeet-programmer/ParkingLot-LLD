import {ParkingSlot} from "./ParkingSlots"
import {IElectricSlot} from "../interfaces/IElectricSlot"
import { VehichleType } from "../enums/VehichleType";
import { ParkingFloor } from "./ParkingFloor";
import { IBikeSlot } from "../interfaces/IBikeSlot";


export class ElectricBikeParkingSlots extends ParkingSlot implements IBikeSlot {

    constructor(slotNumber: number, floor: ParkingFloor) {
        super(slotNumber, floor, [VehichleType.ELECTRIC_BIKE]);
    }

    
}
