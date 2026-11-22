// Варіант 4. Завдання 4: Фабрика декораторів властивостей @Min(minValue)
export function Min(minValue: number) {
  return function (target: any, propertyKey: string) {
    // окреме значення для КОЖНОГО екземпляра (інакше всі об'єкти ділили б одну змінну)
    const values = new WeakMap<object, number>();
    Object.defineProperty(target, propertyKey, {
      get(this: object) {
        return values.get(this);
      },
      set(this: object, newValue: number) {
        if (newValue < minValue) {
          throw new Error(
            `Помилка валідації! Поле '${propertyKey}' не може бути меншим за ${minValue}. Передано: ${newValue}`
          );
        }
        values.set(this, newValue);
      },
      enumerable: true,
      configurable: true
    });
  };
}

export class BookEdition {
  public title: string;

  @Min(1450)
  public year: number;

  constructor(title: string, year: number) {
    this.title = title;
    this.year = year;
  }
}

try {
  const b = new BookEdition("Кобзар", 1840);
  console.log(`${b.title}, ${b.year}`);
  new BookEdition("Рукопис", 1200);
} catch (e: any) {
  console.error("Отримано виключення:", e.message);
}
