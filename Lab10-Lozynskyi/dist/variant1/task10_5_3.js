"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.OrderCalculator = void 0;
exports.LogResult = LogResult;
// Варіант 1. Завдання 3: Декоратор методу @LogResult
function LogResult(target, propertyKey, descriptor) {
    const originalMethod = descriptor.value;
    descriptor.value = function (...args) {
        const result = originalMethod.apply(this, args);
        const time = new Date().toISOString();
        console.log(`[LogResult] Метод '${propertyKey}' викликано о ${time}. Результат:`, result);
        return result;
    };
    return descriptor;
}
class OrderCalculator {
    calculateOrderTotal(prices, quantity = 1) {
        return prices.reduce((sum, p) => sum + p, 0) * quantity;
    }
}
exports.OrderCalculator = OrderCalculator;
__decorate([
    LogResult,
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Array, Number]),
    __metadata("design:returntype", Number)
], OrderCalculator.prototype, "calculateOrderTotal", null);
const calc = new OrderCalculator();
calc.calculateOrderTotal([100, 250, 50], 2);
