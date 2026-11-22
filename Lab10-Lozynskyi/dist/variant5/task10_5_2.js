"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.DiningService = exports.CleaningService = exports.Service = void 0;
exports.calculateTotalBill = calculateTotalBill;
// Варіант 5. Завдання 2: Абстрактний клас Service
class Service {
}
exports.Service = Service;
class CleaningService extends Service {
    hours;
    constructor(hours) {
        super();
        this.hours = hours;
    }
    calculateServiceFee() {
        return this.hours * 200; // 200 грн/год
    }
    getServiceDescription() {
        return `Прибирання (${this.hours} год)`;
    }
}
exports.CleaningService = CleaningService;
class DiningService extends Service {
    guests;
    days;
    constructor(guests, days) {
        super();
        this.guests = guests;
        this.days = days;
    }
    calculateServiceFee() {
        return this.guests * this.days * 350; // 350 грн за гостя на добу
    }
    getServiceDescription() {
        return `Харчування (${this.guests} гост., ${this.days} діб)`;
    }
}
exports.DiningService = DiningService;
function calculateTotalBill(services) {
    return services.reduce((total, s) => total + s.calculateServiceFee(), 0);
}
const guestServices = [new CleaningService(2), new DiningService(2, 3)];
guestServices.forEach(s => console.log(`${s.getServiceDescription()}: ${s.calculateServiceFee()} UAH`));
console.log(`Загальний рахунок: ${calculateTotalBill(guestServices)} UAH`);
