import { IPricingStratergy } from "../interfaces/IPricingStratergy";
import { IPaymentStratergy } from "../interfaces/IPaymentStratergy";
import { Vehicle } from "../mobility/Vehichle";
import { ParkingSlot } from "../Parking/ParkingSlots";
import { HourlyPricingStratergy } from "../pricing/HourlyPricingStratergy";

export class Ticket {

    private static ticketCounter: number = 0;

    private ticketId: string;
    private entryTime: Date;
    private exitTime: Date | null;
    private vehichle: Vehicle;
    private parkingSlot: ParkingSlot;
    private pricingStratergies: IPricingStratergy[];
    private paymentStratergies: IPaymentStratergy[];

    constructor(vehichle: Vehicle, parkingSlot: ParkingSlot, pricingStratergies: IPricingStratergy[]) {
        Ticket.ticketCounter++;
        this.ticketId = "TICKET-" + Ticket.ticketCounter;
        this.entryTime = new Date();
        this.exitTime = null;
        this.vehichle = vehichle;
        this.parkingSlot = parkingSlot;
        this.pricingStratergies = pricingStratergies;
        this.paymentStratergies = [];
    }

    // Getters

    getTicketId(): string {
        return this.ticketId;
    }

    getEntryTime(): Date {
        return this.entryTime;
    }

    getExitTime(): Date | null {
        return this.exitTime;
    }

    getVehicle(): Vehicle {
        return this.vehichle;
    }

    getParkingSlot(): ParkingSlot {
        return this.parkingSlot;
    }

    // Setters

    setExitTime(exitTime: Date): void {
        this.exitTime = exitTime;
    }

    addPaymentStratergy(paymentStratergy: IPaymentStratergy): void {
        this.paymentStratergies.push(paymentStratergy);
    }

    // Methods

    calculatePrice(): number {
        if (!this.exitTime) {
            this.exitTime = new Date();
        }

        // Calculate duration in hours
        const durationMs = this.exitTime.getTime() - this.entryTime.getTime();
        const durationHours = Math.ceil(durationMs / (1000 * 60 * 60));

        // Set hours on hourly pricing strategies using instanceof
        for (const pricingStratergy of this.pricingStratergies) {
            if (pricingStratergy instanceof HourlyPricingStratergy) {
                pricingStratergy.setNumberOfHours(durationHours);
            }
        }

        // Calculate total
        let totalAmount = 0;
        for (const pricingStratergy of this.pricingStratergies) {
            totalAmount += pricingStratergy.calculatePrice();
        }
        return totalAmount;
    }
}