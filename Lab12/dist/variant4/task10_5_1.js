"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.LibraryCard = void 0;
// Варіант 4. Завдання 1: Інкапсуляція — клас LibraryCard
class LibraryCard {
    static { this.MAX_BOOKS = 5; }
    constructor(cardNumber, ownerName) {
        this._borrowedBooksCount = 0;
        this.cardNumber = cardNumber;
        this.ownerName = ownerName;
    }
    get borrowedBooksCount() {
        return this._borrowedBooksCount;
    }
    borrowBook() {
        if (this._borrowedBooksCount >= LibraryCard.MAX_BOOKS) {
            throw new Error(`Ліміт книг вичерпано (максимум ${LibraryCard.MAX_BOOKS})`);
        }
        this._borrowedBooksCount++;
    }
    returnBook() {
        if (this._borrowedBooksCount <= 0) {
            throw new Error("Немає книг для повернення");
        }
        this._borrowedBooksCount--;
    }
    getOwnerName() {
        return this.ownerName;
    }
}
exports.LibraryCard = LibraryCard;
const card = new LibraryCard("LC-001", "Оксана");
card.borrowBook();
card.borrowBook();
card.returnBook();
console.log(`Книг на руках у ${card.getOwnerName()}: ${card.borrowedBooksCount}`);
