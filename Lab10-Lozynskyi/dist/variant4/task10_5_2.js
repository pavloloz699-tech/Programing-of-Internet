"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Magazine = exports.Book = exports.Publication = void 0;
// Варіант 4. Завдання 2: Абстрактний клас Publication
class Publication {
    title;
    constructor(title) {
        this.title = title;
    }
}
exports.Publication = Publication;
class Book extends Publication {
    author;
    pages;
    constructor(title, author, pages) {
        super(title);
        this.author = author;
        this.pages = pages;
    }
    getRentalPrice(days) {
        return days * 3; // 3 грн/день
    }
    getSummary() {
        return `Книга '${this.title}', автор: ${this.author}, ${this.pages} стор.`;
    }
}
exports.Book = Book;
class Magazine extends Publication {
    issueNumber;
    constructor(title, issueNumber) {
        super(title);
        this.issueNumber = issueNumber;
    }
    getRentalPrice(days) {
        return days * 1.5; // 1.5 грн/день
    }
    getSummary() {
        return `Журнал '${this.title}', випуск №${this.issueNumber}`;
    }
}
exports.Magazine = Magazine;
const publications = [new Book("Кобзар", "Т. Шевченко", 320), new Magazine("Wired", 42)];
publications.forEach(p => console.log(`${p.getSummary()} — оренда за 7 днів: ${p.getRentalPrice(7)} UAH`));
