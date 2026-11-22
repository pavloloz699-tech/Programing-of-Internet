"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.HotelRoom = void 0;
// Варіант 5. Завдання 1: Інкапсуляція — клас HotelRoom
class HotelRoom {
    roomNumber;
    _isBooked = false;
    roomType;
    constructor(roomNumber, roomType) {
        this.roomNumber = roomNumber;
        this.roomType = roomType;
    }
    get isBooked() {
        return this._isBooked;
    }
    book() {
        if (this._isBooked) {
            throw new Error(`Номер ${this.roomNumber} вже заброньовано`);
        }
        this._isBooked = true;
    }
    cancelBooking() {
        this._isBooked = false;
    }
    getRoomType() {
        return this.roomType;
    }
}
exports.HotelRoom = HotelRoom;
const room = new HotelRoom(101, "Люкс");
room.book();
console.log(`Номер ${room.roomNumber} (${room.getRoomType()}) заброньовано: ${room.isBooked}`);
