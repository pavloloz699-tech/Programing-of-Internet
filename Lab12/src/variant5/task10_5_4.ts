// Варіант 5. Завдання 4: @Sealed (клас) + @Min(1) (властивість)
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

export function Sealed<T extends new (...args: any[]) => object>(constructor: T) {
  Object.seal(constructor);
  Object.seal(constructor.prototype);
  console.log(`[SEALED] Клас ${constructor.name} запечатано.`);

  // Підклас-обгортка запечатує кожен створений екземпляр (Object.isSealed(room) === true)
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
export class BookingRoom {
  public roomNumber: number;

  @Min(1)
  public guests: number;

  constructor(roomNumber: number, guests: number) {
    this.roomNumber = roomNumber;
    this.guests = guests;
  }
}

try {
  const r = new BookingRoom(101, 2);
  console.log(`Номер ${r.roomNumber}: гостей ${r.guests}`);
  new BookingRoom(102, 0);
} catch (e: any) {
  console.error("Отримано виключення:", e.message);
}
