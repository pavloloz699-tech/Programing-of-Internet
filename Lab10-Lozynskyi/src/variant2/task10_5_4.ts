// Варіант 2. Завдання 4: Фабрика декораторів властивостей @Range(min, max)
export function Range(min: number, max: number) {
  return function (target: any, propertyKey: string) {
    let value: number;
    Object.defineProperty(target, propertyKey, {
      get: () => value,
      set: (newValue: number) => {
        if (newValue < min || newValue > max) {
          throw new Error(
            `Помилка валідації! Поле '${propertyKey}' має бути в діапазоні [${min}, ${max}]. Передано: ${newValue}`
          );
        }
        value = newValue;
      },
      enumerable: true,
      configurable: true
    });
  };
}

export class Car {
  @Range(0, 200)
  public speed: number;

  constructor(public model: string, speed: number) {
    this.speed = speed;
  }
}

try {
  const c = new Car("Škoda", 120);
  console.log(`${c.model}: ${c.speed} км/год`);
  new Car("Bolid", 250);
} catch (e: any) {
  console.error("Отримано виключення:", e.message);
}
