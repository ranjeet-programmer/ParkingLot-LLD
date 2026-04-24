import { ParkingFloor } from "./ParkingFloor";
import { ParkingSlot } from "./ParkingSlots";
import { ParkingSlotStatus } from "../enums/ParkingSlotStatus";
import { VehichleType } from "../enums/VehichleType";

// Singleton Pattern — only one ParkingLot instance in the system
export class ParkingLot {

    private static instance: ParkingLot | null = null;

    private name: string;
    private floors: ParkingFloor[];

    // Private constructor — prevents direct instantiation
    private constructor(name: string) {
        this.name = name;
        this.floors = [];
    }

    // Singleton access point
    static getInstance(name: string = "Default Parking Lot"): ParkingLot {
        if (!ParkingLot.instance) {
            ParkingLot.instance = new ParkingLot(name);
        }
        return ParkingLot.instance;
    }

    // Getters

    getName(): string {
        return this.name;
    }

    getFloors(): ParkingFloor[] {
        return this.floors;
    }

    // Methods

    addFloor(floor: ParkingFloor): void {
        this.floors.push(floor);
        console.log(`Floor ${floor.getFloorNumber()} added to ${this.name}`);
    }

    // Find the first available slot across all floors for a given vehicle type
    getAvailableSlot(vehicleType: VehichleType): ParkingSlot | null {
        for (const floor of this.floors) {
            for (const slot of floor.getParkingSlots()) {
                if (
                    slot.isSlotAvailable() &&
                    slot.getSupportedVehicles().includes(vehicleType)
                ) {
                    return slot;
                }
            }
        }
        return null;
    }

    // Get all available slots for a vehicle type (for display board)
    getAvailableSlotCount(vehicleType: VehichleType): number {
        let count = 0;
        for (const floor of this.floors) {
            for (const slot of floor.getParkingSlots()) {
                if (
                    slot.isSlotAvailable() &&
                    slot.getSupportedVehicles().includes(vehicleType)
                ) {
                    count++;
                }
            }
        }
        return count;
    }

    // Check if parking lot is full for a vehicle type
    isFull(vehicleType: VehichleType): boolean {
        return this.getAvailableSlot(vehicleType) === null;
    }

    // Display board — shows available slots per floor and type
    displayBoard(): void {
        console.log(`\n===== ${this.name} — Display Board =====`);
        for (const floor of this.floors) {
            const slots = floor.getParkingSlots();
            const available = slots.filter(s => s.isSlotAvailable()).length;
            const occupied = slots.filter(s => s.getStatus() === ParkingSlotStatus.OCCUPIED).length;
            console.log(`Floor ${floor.getFloorNumber()}: Available: ${available} | Occupied: ${occupied} | Total: ${slots.length}`);
        }
        console.log("========================================\n");
    }
}
