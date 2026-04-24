import { IPaymentStratergy } from "../interfaces/IPaymentStratergy";

// Handles payment processing — delegates to payment strategy
export class PaymentService {

    // Process a payment using the given strategy
    processPayment(amount: number, paymentStratergy: IPaymentStratergy): void {
        console.log(`[PaymentService] Processing payment of ₹${amount}...`);
        paymentStratergy.pay(amount);
        console.log(`[PaymentService] Payment of ₹${amount} completed.`);
    }
}
