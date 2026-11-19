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
exports.BookingApi = void 0;
exports.DeprecatedMessage = DeprecatedMessage;
// Варіант 5. Завдання 3: Фабрика декораторів методу @DeprecatedMessage(message)
function DeprecatedMessage(message) {
    return function (target, propertyKey, descriptor) {
        const originalMethod = descriptor.value;
        descriptor.value = function (...args) {
            console.warn(`[УВАГА] Метод застарів: ${message}`);
            return originalMethod.apply(this, args);
        };
        return descriptor;
    };
}
class BookingApi {
    oldReserve(roomNumber) {
        return `Номер ${roomNumber} зарезервовано (старий API)`;
    }
}
exports.BookingApi = BookingApi;
__decorate([
    DeprecatedMessage("використовуйте reserveRoom()"),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", String)
], BookingApi.prototype, "oldReserve", null);
const api = new BookingApi();
console.log(api.oldReserve(101));
