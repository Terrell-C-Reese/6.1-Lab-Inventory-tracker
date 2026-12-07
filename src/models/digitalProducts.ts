import { Product } from "./Product";

 export class DigitalProduct extends Product {
    private _fileSize: number;

    constructor(sku: string, name: string, price: number, fileSize: number) {
        super({ sku, name, price });
        this._fileSize = fileSize;
    }

    get fileSize(): string {
        return `${(this._fileSize / 1024).toFixed(2)} MB`;
    }

    override getPriceWithTax(): number {
        return this.price;
    }
}