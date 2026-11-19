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
exports.LibraryService = void 0;
exports.ReadOnlyMethod = ReadOnlyMethod;
// Варіант 4. Завдання 3: Декоратор методу @ReadOnlyMethod
function ReadOnlyMethod(target, propertyKey, descriptor) {
    descriptor.writable = false; // метод більше не можна перезаписати
    descriptor.configurable = false; // і перевизначити через Object.defineProperty
    return descriptor;
}
class LibraryService {
    getLibraryName() {
        return "Центральна бібліотека";
    }
    getWorkingHours() {
        return "09:00-18:00";
    }
}
exports.LibraryService = LibraryService;
__decorate([
    ReadOnlyMethod,
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", String)
], LibraryService.prototype, "getLibraryName", null);
const svc = new LibraryService();
console.log(svc.getLibraryName());
try {
    svc.getLibraryName = () => "Підміна";
}
catch (e) {
    console.error("Отримано виключення:", e.message);
}
console.log(svc.getLibraryName());
