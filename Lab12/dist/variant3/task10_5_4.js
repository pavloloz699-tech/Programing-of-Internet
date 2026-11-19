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
exports.StudentName = void 0;
exports.MinLength = MinLength;
// Варіант 3. Завдання 4: Фабрика декораторів властивостей @MinLength(length)
function MinLength(length) {
    return function (target, propertyKey) {
        // окреме значення для КОЖНОГО екземпляра (інакше всі об'єкти ділили б одну змінну)
        const values = new WeakMap();
        Object.defineProperty(target, propertyKey, {
            get() {
                return values.get(this);
            },
            set(newValue) {
                if (newValue.length < length) {
                    throw new Error(`Помилка валідації! Поле '${propertyKey}' має містити щонайменше ${length} символи. Передано: '${newValue}'`);
                }
                values.set(this, newValue);
            },
            enumerable: true,
            configurable: true
        });
    };
}
class StudentName {
    constructor(firstName, lastName) {
        this.firstName = firstName;
        this.lastName = lastName;
    }
}
exports.StudentName = StudentName;
__decorate([
    MinLength(3),
    __metadata("design:type", String)
], StudentName.prototype, "firstName", void 0);
__decorate([
    MinLength(2),
    __metadata("design:type", String)
], StudentName.prototype, "lastName", void 0);
try {
    const n = new StudentName("Олег", "Бойко");
    console.log(`Студент: ${n.firstName} ${n.lastName}`);
    new StudentName("Іо", "Я");
}
catch (e) {
    console.error("Отримано виключення:", e.message);
}
