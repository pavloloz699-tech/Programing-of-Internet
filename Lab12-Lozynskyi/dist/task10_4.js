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
exports.UserProfile = void 0;
// Фабрика декораторів властивостей для валідації мінімального значення
function Min(minValue) {
    return function (target, propertyKey) {
        // Значення зберігаємо окремо для КОЖНОГО екземпляра (WeakMap),
        // інакше всі об'єкти класу ділили б одну змінну
        const values = new WeakMap();
        const getter = function () {
            return values.get(this);
        };
        const setter = function (newValue) {
            if (newValue < minValue) {
                throw new Error(`Помилка валідації! Поле '${propertyKey}' не може бути меншим за ${minValue}. Передано: ${newValue}`);
            }
            values.set(this, newValue);
        };
        Object.defineProperty(target, propertyKey, {
            get: getter,
            set: setter,
            enumerable: true,
            configurable: true
        });
    };
}
// Декоратор класу: запечатує конструктор, прототип І кожен створений екземпляр
function Sealed(constructor) {
    Object.seal(constructor);
    Object.seal(constructor.prototype);
    console.log(`[SEALED] Клас ${constructor.name} запечатано від розширення.`);
    // Підклас-обгортка: після роботи оригінального конструктора запечатуємо this
    const SealedClass = class extends constructor {
        constructor(...args) {
            super(...args);
            Object.seal(this);
        }
    };
    Object.defineProperty(SealedClass, "name", { value: constructor.name });
    return SealedClass;
}
let UserProfile = class UserProfile {
    constructor(name, age) {
        this.name = name;
        this.age = age;
    }
};
exports.UserProfile = UserProfile;
__decorate([
    Min(18),
    __metadata("design:type", Number)
], UserProfile.prototype, "age", void 0);
exports.UserProfile = UserProfile = __decorate([
    Sealed,
    __metadata("design:paramtypes", [String, Number])
], UserProfile);
try {
    const user1 = new UserProfile("Марія", 22);
    console.log(`Створено користувача: ${user1.name}, вік: ${user1.age}`);
    console.log("Спроба встановити недопустимий вік...");
    const user2 = new UserProfile("Олег", 15); // Викине помилку
}
catch (error) {
    console.error("Отримано виключення:", error.message);
}
