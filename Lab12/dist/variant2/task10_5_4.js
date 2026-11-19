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
exports.Car = void 0;
exports.Range = Range;
// Варіант 2. Завдання 4: Фабрика декораторів властивостей @Range(min, max)
function Range(min, max) {
    return function (target, propertyKey) {
        // окреме значення для КОЖНОГО екземпляра (інакше всі об'єкти ділили б одну змінну)
        const values = new WeakMap();
        Object.defineProperty(target, propertyKey, {
            get() {
                return values.get(this);
            },
            set(newValue) {
                if (newValue < min || newValue > max) {
                    throw new Error(`Помилка валідації! Поле '${propertyKey}' має бути в діапазоні [${min}, ${max}]. Передано: ${newValue}`);
                }
                values.set(this, newValue);
            },
            enumerable: true,
            configurable: true
        });
    };
}
class Car {
    constructor(model, speed) {
        this.model = model;
        this.speed = speed;
    }
}
exports.Car = Car;
__decorate([
    Range(0, 200),
    __metadata("design:type", Number)
], Car.prototype, "speed", void 0);
try {
    const c = new Car("Škoda", 120);
    console.log(`${c.model}: ${c.speed} км/год`);
    new Car("Bolid", 250);
}
catch (e) {
    console.error("Отримано виключення:", e.message);
}
