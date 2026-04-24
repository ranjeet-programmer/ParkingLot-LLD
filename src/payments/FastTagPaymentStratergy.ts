import { IPaymentStratergy } from "../interfaces/IPaymentStratergy";

export class FastTagPaymentStratergy implements IPaymentStratergy {
    pay(amount: number) : void {
        console.log('Paid ' + amount + ' using FastTag');
    }
}