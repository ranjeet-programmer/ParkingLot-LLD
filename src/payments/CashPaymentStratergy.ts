import { IPaymentStratergy } from "../interfaces/IPaymentStratergy";

export class CashPaymentStratergy implements IPaymentStratergy {
    pay(amount: number) : void {
        console.log('Paid ' + amount + ' using Cash');
    }
}