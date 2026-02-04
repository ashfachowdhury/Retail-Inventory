import { db } from './config';
import { collection, addDoc } from 'firebase/firestore';

const initialProducts = [
    { "name": "Rice 5kg", "sku": "GRO-001", "category": "Grocery", "brand": "FreshMart", "price": 480, "quantity": 50 },
    { "name": "Flour 2kg", "sku": "GRO-002", "category": "Grocery", "brand": "FreshMart", "price": 220, "quantity": 40 },
    { "name": "Sugar 1kg", "sku": "GRO-003", "category": "Grocery", "brand": "SweetCo", "price": 110, "quantity": 60 },
    { "name": "Coca Cola 1L", "sku": "BEV-001", "category": "Beverages", "brand": "Coca Cola", "price": 100, "quantity": 100 },
    { "name": "Pepsi 500ml", "sku": "BEV-002", "category": "Beverages", "brand": "Pepsi", "price": 55, "quantity": 120 },
    { "name": "Mineral Water 1.5L", "sku": "BEV-003", "category": "Beverages", "brand": "Aquafina", "price": 35, "quantity": 200 },
    { "name": "Toothpaste", "sku": "PER-001", "category": "Personal Care", "brand": "Colgate", "price": 95, "quantity": 80 },
    { "name": "Shampoo 200ml", "sku": "PER-002", "category": "Personal Care", "brand": "Pantene", "price": 200, "quantity": 60 },
    { "name": "Soap Bar", "sku": "PER-003", "category": "Personal Care", "brand": "Lux", "price": 50, "quantity": 150 },
    { "name": "Dishwashing Liquid", "sku": "HOME-001", "category": "Home & Cleaning", "brand": "Vim", "price": 120, "quantity": 70 },
    { "name": "Floor Cleaner", "sku": "HOME-002", "category": "Home & Cleaning", "brand": "Harpic", "price": 145, "quantity": 50 },
    { "name": "Notebook A4", "sku": "STA-001", "category": "Stationery", "brand": "Matador", "price": 65, "quantity": 200 },
    { "name": "Ball Pen", "sku": "STA-002", "category": "Stationery", "brand": "Reynolds", "price": 15, "quantity": 500 },
    { "name": "USB Mouse", "sku": "ELE-001", "category": "Electronics", "brand": "Logitech", "price": 600, "quantity": 25 },
    { "name": "Keyboard", "sku": "ELE-002", "category": "Electronics", "brand": "A4Tech", "price": 900, "quantity": 20 },
    { "name": "Potato Chips", "sku": "SNK-001", "category": "Snacks", "brand": "Lays", "price": 45, "quantity": 150 },
    { "name": "Chocolate Bar", "sku": "SNK-002", "category": "Snacks", "brand": "Dairy Milk", "price": 70, "quantity": 120 },
    { "name": "Milk 1L", "sku": "DAR-001", "category": "Dairy", "brand": "Pran", "price": 85, "quantity": 90 },
    { "name": "Butter 200g", "sku": "DAR-002", "category": "Dairy", "brand": "Anchor", "price": 220, "quantity": 40 }
];

export const seedDatabase = async () => {
  try {
    const prodsRef = collection(db, "products");
    for (const product of initialProducts) {
      await addDoc(prodsRef, product);
    }
    alert("Inventory Seeded Successfully!");
  } catch (error) {
    console.error("Error seeding database: ", error);
    alert("Error seeding database. Check console.");
  }
};