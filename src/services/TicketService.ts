import { Vehicle } from "../mobility/Vehichle";
import { ParkingSlot } from "../Parking/ParkingSlots";
import { Ticket } from "../Tickets/Ticket";
import { IPricingStratergy } from "../interfaces/IPricingStratergy";

// Handles ticket creation and closure
export class TicketService {

    private defaultPricingStratergies: IPricingStratergy[];

    constructor(defaultPricingStratergies: IPricingStratergy[]) {
        this.defaultPricingStratergies = defaultPricingStratergies;
    }

    // Generate a new ticket when a vehicle is parked
    generateTicket(vehicle: Vehicle, parkingSlot: ParkingSlot): Ticket {
        const ticket = new Ticket(vehicle, parkingSlot, [...this.defaultPricingStratergies]);
        console.log(`[TicketService] Ticket ${ticket.getTicketId()} generated for vehicle ${vehicle.getRegistrationNumber()} at Slot ${parkingSlot.getSlotNumber()}, Floor ${parkingSlot.getFloor().getFloorNumber()}`);
        return ticket;
    }

    // Close the ticket — sets exit time and calculates the total fee
    closeTicket(ticket: Ticket): number {
        ticket.setExitTime(new Date());
        const totalAmount = ticket.calculatePrice();
        console.log(`[TicketService] Ticket ${ticket.getTicketId()} closed. Total fee: ₹${totalAmount}`);
        return totalAmount;
    }
}
