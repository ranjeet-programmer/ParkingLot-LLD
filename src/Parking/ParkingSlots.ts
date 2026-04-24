import { VehichleType } from "../enums/VehichleType";
import { ParkingSlotStatus } from "../enums/ParkingSlotStatus";
import { ParkingFloor } from "./ParkingFloor";
import { Vehicle } from "../mobility/Vehichle";

export abstract class ParkingSlot {

    private supportedVehicles: VehichleType[];
    private status: ParkingSlotStatus;
    private slotNumber: number;
    private floor : ParkingFloor;
    private vehicle : Vehicle | null;

    constructor(slotNumber: number, floor: ParkingFloor, supportedVehicles: VehichleType[]) {
        this.slotNumber = slotNumber;
        this.floor = floor;
        this.status = ParkingSlotStatus.EMPTY;
        this.supportedVehicles = supportedVehicles;
        this.floor.addParkingSlot(this);
    }

    // getters nd setters

    getSlotNumber(): number {
        return this.slotNumber;
    }

    getFloor(): ParkingFloor {
        return this.floor;
    }

    getStatus(): ParkingSlotStatus {
        return this.status;
    }

    getVehicle(): Vehicle | null {
        return this.vehicle;
    }

    getSupportedVehicles(): VehichleType[] {
        return this.supportedVehicles;
    }

    setSlotNumber(slotNumber: number): void {
        this.slotNumber = slotNumber;
    }

    setFloor(floor: ParkingFloor): void {
        this.floor = floor;
    }

    setStatus(status: ParkingSlotStatus): void {
        this.status = status;
    }

    setVehicle(vehicle: Vehicle | null): void {

        const isVehichleTypeSupported: boolean = this.supportedVehicles.some((vehicleType) => vehicleType === vehicle?.getVehicleType());
        
        if (!isVehichleTypeSupported) {
            console.log("Vehichle Type Not Supported");
            return;
        }

        this.vehicle = vehicle;
        this.status = ParkingSlotStatus.OCCUPIED;
    }

    setSupportedVehicles(supportedVehicles: VehichleType[]): void {
        this.supportedVehicles = supportedVehicles;
    }

    // methods

    isSlotAvailable() : boolean {
        return this.status === ParkingSlotStatus.EMPTY;
    }

    removeVehicle() {
        this.status = ParkingSlotStatus.EMPTY;
        this.vehicle = null;
    }

}

