import { IPricingStratergy } from "../interfaces/IPricingStratergy";
import { PricingStratergyType } from "../enums/PricingStratergyType";

export class HourlyPricingStratergy implements IPricingStratergy {

    private pricingStratergy: PricingStratergyType;
    private pricePerHour: number;
    private numberOfHours: number;

    constructor(pricePerHour: number) {
        this.pricingStratergy = PricingStratergyType.HOURLY;
        this.pricePerHour = pricePerHour;
        this.numberOfHours = 1;
    }

    calculatePrice(): number {
        return this.pricePerHour * this.numberOfHours;
    }

    setNumberOfHours(numberOfHours: number): void {
        this.numberOfHours = numberOfHours;
    }

}