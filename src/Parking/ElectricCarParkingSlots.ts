import {ParkingSlot} from "./ParkingSlots"
import {IElectricSlot} from "../interfaces/IElectricSlot"
import {ICarSlot} from "../interfaces/ICarSlot"
import { VehichleType } from "../enums/VehichleType";
import { ParkingFloor } from "./ParkingFloor";


export class ElectricCarParkingSlot extends ParkingSlot implements IElectricSlot, ICarSlot  {


    constructor(slotNumber: number, floor: ParkingFloor) {
        super(slotNumber, floor, [VehichleType.ELECTRIC_CAR, VehichleType.ELECTRIC_BIKE]);
    }

    
}
