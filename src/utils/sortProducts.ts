import { Product } from "../models/Product";

export function priceSort(products: Product[], ascending: boolean = true): Product[] {
    return products.sort((product1, product2) => {
        return ascending ? product1.price - product2.price : product2.price - product1.price;
    });
}

export function nameSort(products: Product[], ascending: boolean = true): Product[] {
    return products.sort((product1, product2) => {
        return ascending ? product1.name.localeCompare(product2.name) : product2.name.localeCompare(product1.name);
    });
}