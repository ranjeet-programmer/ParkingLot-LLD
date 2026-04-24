import { ParkingSlot } from "./ParkingSlots";

export class ParkingFloor {
    
    private floorNumber: number;
    private parkingSlots : ParkingSlot[];

    constructor(floorNumber: number) {
        this.floorNumber = floorNumber;
        this.parkingSlots = [];
    }

    getFloorNumber(): number {
        return this.floorNumber;
    }

    getParkingSlots(): ParkingSlot[] {
        return this.parkingSlots;
    }

    addParkingSlot(slot: ParkingSlot): void {
        this.parkingSlots.push(slot);
    }

    setFloorNumber(floorNumber: number): void {
        this.floorNumber = floorNumber;
    }


}