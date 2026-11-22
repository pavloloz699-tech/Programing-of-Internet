"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.PostOfficeDelivery = exports.CourierDelivery = exports.Delivery = void 0;
// Варіант 1. Завдання 2: Абстрактний клас Delivery
class Delivery {
    name;
    constructor(name) {
        this.name = name;
    }
    printDeliveryInfo() {
        console.log(`Доставка: ${this.name} | Вартість: ${this.calculateCost()} UAH | Термін: ${this.getEstimatedDays()} дн.`);
    }
}
exports.Delivery = Delivery;
class CourierDelivery extends Delivery {
    distanceKm;
    constructor(distanceKm) {
        super("Кур'єр");
        this.distanceKm = distanceKm;
    }
    calculateCost() {
        return 50 + this.distanceKm * 10; // базова ставка + 10 грн/км
    }
    getEstimatedDays() {
        return 1;
    }
}
exports.CourierDelivery = CourierDelivery;
class PostOfficeDelivery extends Delivery {
    weightKg;
    constructor(weightKg) {
        super("Пошта");
        this.weightKg = weightKg;
    }
    calculateCost() {
        return 30 + this.weightKg * 15; // базова ставка + 15 грн/кг
    }
    getEstimatedDays() {
        return 5;
    }
}
exports.PostOfficeDelivery = PostOfficeDelivery;
const deliveries = [new CourierDelivery(12), new PostOfficeDelivery(3)];
deliveries.forEach(d => d.printDeliveryInfo());
