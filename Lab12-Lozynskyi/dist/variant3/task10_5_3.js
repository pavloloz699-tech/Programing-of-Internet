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
exports.RatingCalculator = void 0;
exports.LogExecutionTime = LogExecutionTime;
// Варіант 3. Завдання 3: Декоратор методу @LogExecutionTime
function LogExecutionTime(target, propertyKey, descriptor) {
    const originalMethod = descriptor.value;
    descriptor.value = function (...args) {
        const start = performance.now();
        const result = originalMethod.apply(this, args);
        const end = performance.now();
        console.log(`[LOG] Метод '${propertyKey}' виконано за ${(end - start).toFixed(3)} мс`);
        return result;
    };
    return descriptor;
}
class RatingCalculator {
    // Рейтинг студентського потоку = середнє арифметичне оцінок усіх студентів
    calculateStreamRating(marks) {
        if (marks.length === 0)
            return 0;
        return marks.reduce((a, b) => a + b, 0) / marks.length;
    }
}
exports.RatingCalculator = RatingCalculator;
__decorate([
    LogExecutionTime,
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Array]),
    __metadata("design:returntype", Number)
], RatingCalculator.prototype, "calculateStreamRating", null);
const rc = new RatingCalculator();
console.log("Рейтинг потоку:", rc.calculateStreamRating([95, 80, 70, 100]));
