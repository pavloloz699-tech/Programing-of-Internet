"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.PassengerTask = exports.TruckTask = exports.TransportTask = void 0;
// Варіант 2. Завдання 2: Абстрактний клас TransportTask
class TransportTask {
    name;
    distanceKm;
    constructor(name, distanceKm) {
        this.name = name;
        this.distanceKm = distanceKm;
    }
    printInfo() {
        console.log(`${this.name}: ${this.distanceKm} км, час ${this.calculateTravelTime().toFixed(2)} год, ` +
            `пальне ${this.calculateFuelConsumption().toFixed(2)} л`);
    }
}
exports.TransportTask = TransportTask;
class TruckTask extends TransportTask {
    loadTons;
    constructor(distanceKm, loadTons) {
        super("Вантажний рейс", distanceKm);
        this.loadTons = loadTons;
    }
    calculateTravelTime() {
        return this.distanceKm / 60; // середня швидкість 60 км/год
    }
    calculateFuelConsumption() {
        // 25 л/100 км + 2 л/100 км за кожну тонну вантажу
        return (this.distanceKm / 100) * (25 + this.loadTons * 2);
    }
}
exports.TruckTask = TruckTask;
class PassengerTask extends TransportTask {
    passengers;
    constructor(distanceKm, passengers) {
        super("Пасажирський рейс", distanceKm);
        this.passengers = passengers;
    }
    calculateTravelTime() {
        return this.distanceKm / 90; // середня швидкість 90 км/год
    }
    calculateFuelConsumption() {
        return (this.distanceKm / 100) * 8; // 8 л/100 км
    }
}
exports.PassengerTask = PassengerTask;
const tasks = [new TruckTask(300, 5), new PassengerTask(180, 20)];
tasks.forEach(t => t.printInfo());
