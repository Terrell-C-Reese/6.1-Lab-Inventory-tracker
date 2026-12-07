import { Product } from "./Product"; 
import { DiscountableProduct } from "./discountableProduct";

export class PhysicalProduct extends Product implements DiscountableProduct { 
   private _weight:number;
   bulkAmount: number;

    constructor(sku:string, name:string, price:number, weight:number, bulkAmount:number) {
        super({ sku, name, price });
        this._weight = weight;
        this.bulkAmount = bulkAmount;
        this.discountByBulk();
    } 

   get weight():string {
        return `${(this._weight / 2.205).toFixed(2)} kgs`; 
        
} 

    addDiscount(discountPercentage:number):void {  
        const discountBy = this.price * (discountPercentage / 100);
        this.price -= discountBy;

    }

    private discountByBulk(): void {
        if(this.bulkAmount >= 7 || this._weight > 10) {
            this.addDiscount(10);
        }
    }
    
    override getPriceWithTax():number {
        const taxRate: number = 0.1; 
        return this.price + (this.price * taxRate);
    }
}
