"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Vehicle = void 0;
// Варіант 2. Завдання 1: Інкапсуляція — клас Vehicle
class Vehicle {
    static { this.TANK_CAPACITY = 60; } // літрів
    constructor(vin, brand, initialFuel = 0) {
        this.vin = vin;
        this.brand = brand;
        if (initialFuel < 0 || initialFuel > Vehicle.TANK_CAPACITY) {
            throw new Error(`Початковий рівень пального має бути від 0 до ${Vehicle.TANK_CAPACITY} л`);
        }
        this._fuelLevel = initialFuel;
    }
    get fuelLevel() {
        return this._fuelLevel;
    }
    refuel(amount) {
        if (amount <= 0) {
            throw new Error("Кількість пального має бути більшою за 0");
        }
        if (this._fuelLevel + amount > Vehicle.TANK_CAPACITY) {
            throw new Error(`Перевищено об'єм баку (${Vehicle.TANK_CAPACITY} л)`);
        }
        this._fuelLevel += amount;
    }
    getBrand() {
        return this.brand;
    }
}
exports.Vehicle = Vehicle;
const car = new Vehicle("WVWZZZ1JZXW000001", "Volkswagen", 10);
car.refuel(30);
console.log(`Рівень пального ${car.getBrand()}: ${car.fuelLevel} л`);
