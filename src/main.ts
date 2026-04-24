import { ParkingLot } from "./Parking/ParkingLot";
import { ParkingFloor } from "./Parking/ParkingFloor";
import { VehichleType } from "./enums/VehichleType";
import { VehicleFactory } from "./factories/VehicleFactory";
import { ParkingSlotFactory } from "./factories/ParkingSlotFactory";
import { ParkingLotService } from "./services/ParkingLotService";
import { TicketService } from "./services/TicketService";
import { PaymentService } from "./services/PaymentService";
import { HourlyPricingStratergy } from "./pricing/HourlyPricingStratergy";
import { ConstantPricingStratergy } from "./pricing/ConstantPricingStratergy";
import { CardPaymentStratergy } from "./payments/CardPaymentStratergy";
import { CashPaymentStratergy } from "./payments/CashPaymentStratergy";

// ==========================================
// PARKING LOT LLD — DEMO
// ==========================================

// 1. SINGLETON — Get the single ParkingLot instance
const parkingLot = ParkingLot.getInstance("City Center Parking");
console.log(`Created: ${parkingLot.getName()}`);

// 2. Setup floors
const floor1 = new ParkingFloor(1);
const floor2 = new ParkingFloor(2);
parkingLot.addFloor(floor1);
parkingLot.addFloor(floor2);

// 3. FACTORY — Create parking slots using ParkingSlotFactory
// Floor 1: 2 car slots, 2 bike slots
ParkingSlotFactory.createParkingSlot(VehichleType.CAR, 1, floor1);
ParkingSlotFactory.createParkingSlot(VehichleType.CAR, 2, floor1);
ParkingSlotFactory.createParkingSlot(VehichleType.BIKE, 3, floor1);
ParkingSlotFactory.createParkingSlot(VehichleType.BIKE, 4, floor1);

// Floor 2: 1 electric car slot, 1 electric bike slot
ParkingSlotFactory.createParkingSlot(VehichleType.ELECTRIC_CAR, 1, floor2);
ParkingSlotFactory.createParkingSlot(VehichleType.ELECTRIC_BIKE, 2, floor2);

// 4. Setup services
// STRATEGY — Pricing strategies: ₹50/hour + ₹100 flat base fee
const pricingStrategies = [
    new HourlyPricingStratergy(50),
    new ConstantPricingStratergy()
];
const ticketService = new TicketService(pricingStrategies);
const paymentService = new PaymentService();
const parkingLotService = new ParkingLotService(ticketService, paymentService);

// 5. Display board — before parking
parkingLotService.displayBoard();

// 6. FACTORY — Create vehicles using VehicleFactory
const car1 = VehicleFactory.createVehicle(VehichleType.CAR, "MH-12-AB-1234", "White");
const bike1 = VehicleFactory.createVehicle(VehichleType.BIKE, "MH-12-CD-5678", "Black");
const eCar1 = VehicleFactory.createVehicle(VehichleType.ELECTRIC_CAR, "MH-12-EV-0001", "Blue");

// 7. Park vehicles via ParkingLotService
const ticket1 = parkingLotService.parkVehicle(car1);
const ticket2 = parkingLotService.parkVehicle(bike1);
const ticket3 = parkingLotService.parkVehicle(eCar1);

// 8. Display board — after parking
parkingLotService.displayBoard();

// 9. Try parking when lot is about to fill
const car2 = VehicleFactory.createVehicle(VehichleType.CAR, "MH-12-XY-9999", "Red");
const car3 = VehicleFactory.createVehicle(VehichleType.CAR, "MH-12-ZZ-0000", "Silver");
parkingLotService.parkVehicle(car2);   // Should succeed (1 car slot left)
parkingLotService.parkVehicle(car3);   // Should fail (lot full for cars)

// 10. STRATEGY — Unpark car1 with Card payment
if (ticket1) {
    const cardPayment = new CardPaymentStratergy();
    parkingLotService.unparkVehicle(ticket1, cardPayment);
}

// 11. Display board — after unparking
parkingLotService.displayBoard();

// 12. Unpark bike with Cash payment
if (ticket2) {
    const cashPayment = new CashPaymentStratergy();
    parkingLotService.unparkVehicle(ticket2, cashPayment);
}

// 13. SINGLETON verification — same instance
const parkingLot2 = ParkingLot.getInstance("Different Name");
console.log(`\nSingleton check: ${parkingLot === parkingLot2 ? "PASS ✅ (same instance)" : "FAIL ❌ (different instance)"}`);
console.log(`Name is still: ${parkingLot2.getName()}`);

console.log("\n✅ All patterns demonstrated: Singleton, Factory, Strategy");
