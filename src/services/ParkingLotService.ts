import { Vehicle } from "../mobility/Vehichle";
import { Ticket } from "../Tickets/Ticket";
import { ParkingLot } from "../Parking/ParkingLot";
import { ParkingSlot } from "../Parking/ParkingSlots";
import { IPaymentStratergy } from "../interfaces/IPaymentStratergy";
import { VehichleType } from "../enums/VehichleType";
import { TicketService } from "./TicketService";
import { PaymentService } from "./PaymentService";

// Core orchestrator — coordinates parking, unparking, and slot management
export class ParkingLotService {

    private parkingLot: ParkingLot;
    private ticketService: TicketService;
    private paymentService: PaymentService;

    constructor(ticketService: TicketService, paymentService: PaymentService) {
        this.parkingLot = ParkingLot.getInstance();
        this.ticketService = ticketService;
        this.paymentService = paymentService;
    }

    // Park a vehicle — find slot, assign vehicle, generate ticket
    parkVehicle(vehicle: Vehicle): Ticket | null {
        const vehicleType = vehicle.getVehicleType();

        // Check if lot is full for this vehicle type
        if (this.parkingLot.isFull(vehicleType)) {
            console.log(`[ParkingLotService] No available slot for vehicle type: ${vehicleType}`);
            return null;
        }

        // Find available slot
        const availableSlot = this.parkingLot.getAvailableSlot(vehicleType);
        if (!availableSlot) {
            return null;
        }

        // Assign vehicle to slot
        availableSlot.setVehicle(vehicle);

        // Generate ticket
        const ticket = this.ticketService.generateTicket(vehicle, availableSlot);
        return ticket;
    }

    // Unpark a vehicle — calculate fee, process payment, free slot
    unparkVehicle(ticket: Ticket, paymentStratergy: IPaymentStratergy): number {
        // Close ticket and calculate fee
        const totalAmount = this.ticketService.closeTicket(ticket);

        // Process payment
        this.paymentService.processPayment(totalAmount, paymentStratergy);

        // Free the parking slot
        const parkingSlot = ticket.getParkingSlot();
        parkingSlot.removeVehicle();
        console.log(`[ParkingLotService] Slot ${parkingSlot.getSlotNumber()} on Floor ${parkingSlot.getFloor().getFloorNumber()} is now free.`);

        return totalAmount;
    }

    // Get all available slots for a vehicle type
    getAvailableSlots(vehicleType: VehichleType): ParkingSlot[] {
        const availableSlots: ParkingSlot[] = [];
        for (const floor of this.parkingLot.getFloors()) {
            for (const slot of floor.getParkingSlots()) {
                if (slot.isSlotAvailable() && slot.getSupportedVehicles().includes(vehicleType)) {
                    availableSlots.push(slot);
                }
            }
        }
        return availableSlots;
    }

    // Display board
    displayBoard(): void {
        this.parkingLot.displayBoard();
    }
}
