// Варіант 1. Завдання 4: Фабрика декораторів властивостей @Max(maxValue)
export function Max(maxValue: number) {
  return function (target: any, propertyKey: string) {
    // окреме значення для КОЖНОГО екземпляра (інакше всі об'єкти ділили б одну змінну)
    const values = new WeakMap<object, number>();
    Object.defineProperty(target, propertyKey, {
      get(this: object) {
        return values.get(this);
      },
      set(this: object, newValue: number) {
        if (newValue > maxValue) {
          throw new Error(
            `Помилка валідації! Поле '${propertyKey}' не може бути більшим за ${maxValue}. Передано: ${newValue}`
          );
        }
        values.set(this, newValue);
      },
      enumerable: true,
      configurable: true
    });
  };
}

export class StockItem {
  public title: string;

  @Max(1000)
  public quantity: number;

  constructor(title: string, quantity: number) {
    this.title = title;
    this.quantity = quantity;
  }
}

try {
  const ok = new StockItem("Мишка", 500);
  console.log(`На складі: ${ok.title} — ${ok.quantity} шт.`);
  new StockItem("Клавіатура", 1500);
} catch (e: any) {
  console.error("Отримано виключення:", e.message);
}
