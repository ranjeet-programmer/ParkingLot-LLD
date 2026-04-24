import { VehichleType } from "../enums/VehichleType";
import { ParkingSlot } from "../Parking/ParkingSlots";
import { ParkingFloor } from "../Parking/ParkingFloor";
import { BikeParkingSlot } from "../Parking/BikeParkingSlot";
import { CarParkingSlot } from "../Parking/CarParkingSlot";
import { ElectricBikeParkingSlots } from "../Parking/ElectricBikeParkingSlot";
import { ElectricCarParkingSlot } from "../Parking/ElectricCarParkingSlots";

// Factory Pattern — centralizes parking slot creation logic
export class ParkingSlotFactory {

    static createParkingSlot(type: VehichleType, slotNumber: number, floor: ParkingFloor): ParkingSlot {
        switch (type) {
            case VehichleType.BIKE:
                return new BikeParkingSlot(slotNumber, floor);
            case VehichleType.CAR:
                return new CarParkingSlot(slotNumber, floor);
            case VehichleType.ELECTRIC_BIKE:
                return new ElectricBikeParkingSlots(slotNumber, floor);
            case VehichleType.ELECTRIC_CAR:
                return new ElectricCarParkingSlot(slotNumber, floor);
            default:
                throw new Error(`Unsupported slot type: ${type}`);
        }
    }
}
