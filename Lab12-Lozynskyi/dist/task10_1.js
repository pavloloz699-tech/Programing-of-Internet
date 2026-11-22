"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.BankAccount = void 0;
class BankAccount {
    constructor(accountNumber, holderName, initialBalance) {
        this.accountNumber = accountNumber;
        this.holderName = holderName;
        this._balance = initialBalance > 0 ? initialBalance : 0;
    }
    // Getter для безпечного читання балансу
    get balance() {
        return this._balance;
    }
    // Метод поповнення
    deposit(amount) {
        if (amount <= 0) {
            console.log("Сума поповнення повинна бути більшою за 0");
            return;
        }
        this._balance += amount;
        console.log(`[${this.accountNumber}] Поповнено на ${amount} UAH. Поточний баланс: ${this._balance} UAH`);
    }
    // Метод зняття
    withdraw(amount) {
        if (amount > this._balance) {
            console.log(`[${this.accountNumber}] Недостатньо коштів на рахунку!`);
            return false;
        }
        this._balance -= amount;
        console.log(`[${this.accountNumber}] Знято ${amount} UAH. Залишок: ${this._balance} UAH`);
        return true;
    }
}
exports.BankAccount = BankAccount;
const myAccount = new BankAccount("UA123456789", "Олексій", 1000);
myAccount.deposit(500);
myAccount.withdraw(2000); // Помилка: недостатньо коштів
myAccount.withdraw(300);
console.log(`Загальний баланс: ${myAccount.balance} UAH`);
