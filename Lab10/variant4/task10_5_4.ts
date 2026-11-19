// Варіант 4. Завдання 4: Фабрика декораторів властивостей @Min(minValue)
export function Min(minValue: number) {
  return function (target: any, propertyKey: string) {
    let value: number;
    Object.defineProperty(target, propertyKey, {
      get: () => value,
      set: (newValue: number) => {
        if (newValue < minValue) {
          throw new Error(
            `Помилка валідації! Поле '${propertyKey}' не може бути меншим за ${minValue}. Передано: ${newValue}`
          );
        }
        value = newValue;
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
