// Фабрика декораторів властивостей для валідації мінімального значення
function Min(minValue: number) {
  return function (target: any, propertyKey: string) {
    // Значення зберігаємо окремо для КОЖНОГО екземпляра (WeakMap),
    // інакше всі об'єкти класу ділили б одну змінну
    const values = new WeakMap<object, number>();
    const getter = function (this: object) {
      return values.get(this);
    };
    const setter = function (this: object, newValue: number) {
      if (newValue < minValue) {
        throw new Error(
          `Помилка валідації! Поле '${propertyKey}' не може бути меншим за ${minValue}. Передано: ${newValue}`
        );
      }
      values.set(this, newValue);
    };
    Object.defineProperty(target, propertyKey, {
      get: getter,
      set: setter,
      enumerable: true,
      configurable: true
    });
  };
}

// Декоратор класу: запечатує конструктор, прототип І кожен створений екземпляр
function Sealed<T extends new (...args: any[]) => object>(constructor: T) {
  Object.seal(constructor);
  Object.seal(constructor.prototype);
  console.log(`[SEALED] Клас ${constructor.name} запечатано від розширення.`);

  // Підклас-обгортка: після роботи оригінального конструктора запечатуємо this
  const SealedClass = class extends constructor {
    constructor(...args: any[]) {
      super(...args);
      Object.seal(this);
    }
  };
  Object.defineProperty(SealedClass, "name", { value: constructor.name });
  return SealedClass;
}

@Sealed
export class UserProfile {
  public name: string;

  @Min(18)
  public age: number;

  constructor(name: string, age: number) {
    this.name = name;
    this.age = age;
  }
}

try {
  const user1 = new UserProfile("Марія", 22);
  console.log(`Створено користувача: ${user1.name}, вік: ${user1.age}`);
  console.log("Спроба встановити недопустимий вік...");
  const user2 = new UserProfile("Олег", 15); // Викине помилку
} catch (error: any) {
  console.error("Отримано виключення:", error.message);
}
