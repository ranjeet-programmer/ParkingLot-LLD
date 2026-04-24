import {IPaymentStratergy} from "../interfaces/IPaymentStratergy"

export class CardPaymentStratergy implements IPaymentStratergy {

    pay(amount: number): void {
        console.log("Paid " + amount + " using card");
    }
}
