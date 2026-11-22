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
exports.BookingRoom = void 0;
exports.Min = Min;
exports.Sealed = Sealed;
// Варіант 5. Завдання 4: @Sealed (клас) + @Min(1) (властивість)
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
function Sealed(constructor) {
    Object.seal(constructor);
    Object.seal(constructor.prototype);
    console.log(`[SEALED] Клас ${constructor.name} запечатано.`);
    // Підклас-обгортка запечатує кожен створений екземпляр (Object.isSealed(room) === true)
    const SealedClass = class extends constructor {
        constructor(...args) {
            super(...args);
            Object.seal(this);
        }
    };
    Object.defineProperty(SealedClass, "name", { value: constructor.name });
    return SealedClass;
}
let BookingRoom = class BookingRoom {
    constructor(roomNumber, guests) {
        this.roomNumber = roomNumber;
        this.guests = guests;
    }
};
exports.BookingRoom = BookingRoom;
__decorate([
    Min(1),
    __metadata("design:type", Number)
], BookingRoom.prototype, "guests", void 0);
exports.BookingRoom = BookingRoom = __decorate([
    Sealed,
    __metadata("design:paramtypes", [Number, Number])
], BookingRoom);
try {
    const r = new BookingRoom(101, 2);
    console.log(`Номер ${r.roomNumber}: гостей ${r.guests}`);
    new BookingRoom(102, 0);
}
catch (e) {
    console.error("Отримано виключення:", e.message);
}
