import { IPricingStratergy } from "../interfaces/IPricingStratergy";
import { PricingStratergyType } from "../enums/PricingStratergyType";
export class ConstantPricingStratergy implements IPricingStratergy {

    private pricingStratergy: PricingStratergyType;
    
    constructor() {
        this.pricingStratergy = PricingStratergyType.CONSTANT;
    }

    calculatePrice(): number {
        console.log('Calculating price using constant pricing strategy');
        return 100;
    }

    getPricingStratergy() : PricingStratergyType {
        return this.pricingStratergy;
    }
}   