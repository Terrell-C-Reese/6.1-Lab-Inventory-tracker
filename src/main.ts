import {Product} from "./models/Product";
import {PhysicalProduct} from "./models/physicalProduct";
import {DigitalProduct} from "./models/digitalProducts";
import {calculateTax} from "./utils/taxCalculator";
import {priceSort, nameSort} from "./utils/sortProducts";

const macbook_air = new PhysicalProduct("MBP2023", "MacBook Air", 999.99, 2.8, 5);
const macbook_neo = new PhysicalProduct("MBP2024", "MacBook Neo", 1299.99, 3.2, 8);
const apple_airpods_excess = new PhysicalProduct("APEX2023", "Apple AirPods Excess", 199.99, 0.5, 10);
const adobe_photoshop = new DigitalProduct("ADPS2023", "Adobe Photoshop", 19.99, 2048);
const adobe_illustrator = new DigitalProduct("ADIL2023", "Adobe Illustrator", 14.99, 1024);

apple_airpods_excess.addDiscount(35);
const products: Product[] = [macbook_air, macbook_neo, apple_airpods_excess, adobe_photoshop, adobe_illustrator];

// Pre-Sorted
products.forEach((product) => {  
  console.log(product.displayDetails());
  console.log(`Price with tax: $${product.getPriceWithTax().toFixed(2)}`); 
  console.log(`Tax Amount: $${calculateTax(product).toFixed(2)}`);   
  console.log("-----------------------------------");  
});

console.log("--- Sorted by Price ---");
priceSort(products).forEach((product) => {
    console.log(product.displayDetails());
    console.log(`Price with tax: $${product.getPriceWithTax().toFixed(2)}`);
    console.log(`Tax amount: $${calculateTax(product).toFixed(2)}`);
});

console.log("\n--- Sorted by Name ---");
nameSort(products).forEach((product) => {
    console.log(product.displayDetails());
    console.log(`Price with tax: $${product.getPriceWithTax().toFixed(2)}`);
    console.log(`Tax amount: $${calculateTax(product).toFixed(2)}`);
});
