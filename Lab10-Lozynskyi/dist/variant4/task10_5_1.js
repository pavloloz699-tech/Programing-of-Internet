"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.LibraryCard = void 0;
// Варіант 4. Завдання 1: Інкапсуляція — клас LibraryCard
class LibraryCard {
    static MAX_BOOKS = 5;
    cardNumber;
    _borrowedBooksCount = 0;
    ownerName;
    constructor(cardNumber, ownerName) {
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
