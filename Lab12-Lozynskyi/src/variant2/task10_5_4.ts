// Варіант 2. Завдання 4: Фабрика декораторів властивостей @Range(min, max)
export function Range(min: number, max: number) {
  return function (target: any, propertyKey: string) {
    // окреме значення для КОЖНОГО екземпляра (інакше всі об'єкти ділили б одну змінну)
    const values = new WeakMap<object, number>();
    Object.defineProperty(target, propertyKey, {
      get(this: object) {
        return values.get(this);
      },
      set(this: object, newValue: number) {
        if (newValue < min || newValue > max) {
          throw new Error(
            `Помилка валідації! Поле '${propertyKey}' має бути в діапазоні [${min}, ${max}]. Передано: ${newValue}`
          );
        }
        values.set(this, newValue);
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
