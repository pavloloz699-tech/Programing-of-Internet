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
exports.DataProcessor = void 0;
// Декоратор методу
function LogExecutionTime(target, propertyKey, descriptor) {
    const originalMethod = descriptor.value;
    descriptor.value = function (...args) {
        console.log(`[LOG] Початок виконання методу '${propertyKey}' з аргументами:`, args);
        const start = performance.now();
        // Викликаємо оригінальний метод
        const result = originalMethod.apply(this, args);
        const end = performance.now();
        console.log(`[LOG] Метод '${propertyKey}' виконано за ${(end - start).toFixed(3)} мс`);
        return result;
    };
    return descriptor;
}
class DataProcessor {
    processHeavyData(count) {
        let sum = 0;
        for (let i = 0; i < count; i++) {
            sum += Math.sqrt(i);
        }
        return sum;
    }
}
exports.DataProcessor = DataProcessor;
__decorate([
    LogExecutionTime,
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", Number)
], DataProcessor.prototype, "processHeavyData", null);
const processor = new DataProcessor();
processor.processHeavyData(5000000);
