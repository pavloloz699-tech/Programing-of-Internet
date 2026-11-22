// Варіант 3. Завдання 4: Фабрика декораторів властивостей @MinLength(length)
export function MinLength(length: number) {
  return function (target: any, propertyKey: string) {
    let value: string;
    Object.defineProperty(target, propertyKey, {
      get: () => value,
      set: (newValue: string) => {
        if (newValue.length < length) {
          throw new Error(
            `Помилка валідації! Поле '${propertyKey}' має містити щонайменше ${length} символи. Передано: '${newValue}'`
          );
        }
        value = newValue;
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
