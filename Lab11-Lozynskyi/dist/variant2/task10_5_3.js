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
exports.RiskyService = void 0;
exports.CatchError = CatchError;
// Варіант 2. Завдання 3: Декоратор методу @CatchError
function CatchError(target, propertyKey, descriptor) {
    const originalMethod = descriptor.value;
    descriptor.value = function (...args) {
        try {
            return originalMethod.apply(this, args);
        }
        catch (error) {
            console.error(`[CatchError] Помилка у методі '${propertyKey}': ${error.message}`);
            return undefined; // програма продовжує роботу
        }
    };
    return descriptor;
}
class RiskyService {
    failingMethod() {
        throw new Error("Щось пішло не так");
    }
    safeMethod(a, b) {
        return a + b;
    }
}
exports.RiskyService = RiskyService;
__decorate([
    CatchError,
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], RiskyService.prototype, "failingMethod", null);
__decorate([
    CatchError,
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, Number]),
    __metadata("design:returntype", Number)
], RiskyService.prototype, "safeMethod", null);
const service = new RiskyService();
service.failingMethod();
console.log("Програма продовжує виконання. 2 + 3 =", service.safeMethod(2, 3));
