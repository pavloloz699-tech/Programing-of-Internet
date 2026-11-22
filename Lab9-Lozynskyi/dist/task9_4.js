"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
// Узагальнений клас із обмеженням (Constraint): T повинен мати поле 'id'
class DataStorage {
    items = [];
    // Додавання елемента в сховище
    addItem(item) {
        this.items.push(item);
        console.log(`[Storage] Елемент з ID=${item.id} успішно додано.`);
    }
    // Отримання елемента за ID
    getItemById(id) {
        return this.items.find(item => item.id === id);
    }
    // Видалення елемента за ID
    removeItem(id) {
        const index = this.items.findIndex(item => item.id === id);
        if (index !== -1) {
            this.items.splice(index, 1);
            return true;
        }
        return false;
    }
    // Отримання всіх елементів
    getAllItems() {
        return [...this.items];
    }
}
const userStorage = new DataStorage();
userStorage.addItem({ id: 101, name: "Олена", email: "olena@example.com" });
userStorage.addItem({ id: 102, name: "Максим", email: "maksim@example.com" });
const foundUser = userStorage.getItemById(101);
console.log("Знайдений користувач:", foundUser);
const configStorage = new DataStorage();
configStorage.addItem({ id: "theme", key: "darkMode", value: true });
configStorage.addItem({ id: "lang", key: "language", value: "uk-UA" });
console.log("Всі налаштування:", configStorage.getAllItems());
