// Варіант 3. Завдання 4: Фабрика декораторів властивостей @MinLength(length)
export function MinLength(length: number) {
  return function (target: any, propertyKey: string) {
    // окреме значення для КОЖНОГО екземпляра (інакше всі об'єкти ділили б одну змінну)
    const values = new WeakMap<object, string>();
    Object.defineProperty(target, propertyKey, {
      get(this: object) {
        return values.get(this);
      },
      set(this: object, newValue: string) {
        if (newValue.length < length) {
          throw new Error(
            `Помилка валідації! Поле '${propertyKey}' має містити щонайменше ${length} символи. Передано: '${newValue}'`
          );
        }
        values.set(this, newValue);
      },
      enumerable: true,
      configurable: true
    });
  };
}

export class StudentName {
  @MinLength(3)
  public firstName: string;

  @MinLength(2)
  public lastName: string;

  constructor(firstName: string, lastName: string) {
    this.firstName = firstName;
    this.lastName = lastName;
  }
}

try {
  const n = new StudentName("Олег", "Бойко");
  console.log(`Студент: ${n.firstName} ${n.lastName}`);
  new StudentName("Іо", "Я");
} catch (e: any) {
  console.error("Отримано виключення:", e.message);
}
