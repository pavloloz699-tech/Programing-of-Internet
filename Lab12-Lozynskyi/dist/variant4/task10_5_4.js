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
exports.BookEdition = void 0;
exports.Min = Min;
// Варіант 4. Завдання 4: Фабрика декораторів властивостей @Min(minValue)
function Min(minValue) {
    return function (target, propertyKey) {
        // окреме значення для КОЖНОГО екземпляра (інакше всі об'єкти ділили б одну змінну)
        const values = new WeakMap();
        Object.defineProperty(target, propertyKey, {
            get() {
                return values.get(this);
            },
            set(newValue) {
                if (newValue < minValue) {
                    throw new Error(`Помилка валідації! Поле '${propertyKey}' не може бути меншим за ${minValue}. Передано: ${newValue}`);
                }
                values.set(this, newValue);
            },
            enumerable: true,
            configurable: true
        });
    };
}
class BookEdition {
    constructor(title, year) {
        this.title = title;
        this.year = year;
    }
}
exports.BookEdition = BookEdition;
__decorate([
    Min(1450),
    __metadata("design:type", Number)
], BookEdition.prototype, "year", void 0);
try {
    const b = new BookEdition("Кобзар", 1840);
    console.log(`${b.title}, ${b.year}`);
    new BookEdition("Рукопис", 1200);
}
catch (e) {
    console.error("Отримано виключення:", e.message);
}
