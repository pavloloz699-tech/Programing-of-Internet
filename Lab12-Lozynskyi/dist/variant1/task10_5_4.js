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
exports.StockItem = void 0;
exports.Max = Max;
// Варіант 1. Завдання 4: Фабрика декораторів властивостей @Max(maxValue)
function Max(maxValue) {
    return function (target, propertyKey) {
        // окреме значення для КОЖНОГО екземпляра (інакше всі об'єкти ділили б одну змінну)
        const values = new WeakMap();
        Object.defineProperty(target, propertyKey, {
            get() {
                return values.get(this);
            },
            set(newValue) {
                if (newValue > maxValue) {
                    throw new Error(`Помилка валідації! Поле '${propertyKey}' не може бути більшим за ${maxValue}. Передано: ${newValue}`);
                }
                values.set(this, newValue);
            },
            enumerable: true,
            configurable: true
        });
    };
}
class StockItem {
    constructor(title, quantity) {
        this.title = title;
        this.quantity = quantity;
    }
}
exports.StockItem = StockItem;
__decorate([
    Max(1000),
    __metadata("design:type", Number)
], StockItem.prototype, "quantity", void 0);
try {
    const ok = new StockItem("Мишка", 500);
    console.log(`На складі: ${ok.title} — ${ok.quantity} шт.`);
    new StockItem("Клавіатура", 1500);
}
catch (e) {
    console.error("Отримано виключення:", e.message);
}
