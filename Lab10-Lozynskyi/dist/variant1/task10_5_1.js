"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Product = void 0;
// Варіант 1. Завдання 1: Інкапсуляція — клас Product
class Product {
    id;
    _price;
    name;
    constructor(id, name, price) {
        this.id = id;
        this.name = name;
        this._price = price;
        this.price = price; // проходимо через сеттер -> валідація
    }
    get price() {
        return this._price;
    }
    set price(value) {
        if (value <= 0) {
            throw new Error("Ціна повинна бути більшою за 0");
        }
        this._price = value;
    }
    // Застосування знижки у відсотках
    applyDiscount(percent) {
        this._price = this._price * (1 - percent / 100);
    }
    getName() {
        return this.name;
    }
}
exports.Product = Product;
const laptop = new Product(1, "Ноутбук", 28000);
laptop.applyDiscount(10);
console.log(`Ціна ${laptop.getName()} після знижки: ${laptop.price}`);
