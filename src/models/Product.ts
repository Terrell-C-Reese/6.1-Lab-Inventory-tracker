export class Product {
    sku:string; 
    name:string;
    price:number;

    constructor({ sku = "", name = "", price = 0.00 }: { sku?: string; name?: string; price?: number; } = {}) {
        this.sku = sku;
        this.name = name;
        this.price = price;
    }

displayDetails():string {
    if(!this.sku || !this.name || this.price < 0) {
        return "Invalid product details.";
    }
    else{
        return `${this.name} (${this.sku}): $${this.price.toFixed(2)}`;
    }
}

getPriceWithTax():number {
    const taxRate:number = 0.1;
    return this.price + (this.price * taxRate);
    }
}