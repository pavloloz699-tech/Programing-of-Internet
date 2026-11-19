// Варіант 5. Завдання 4: @Sealed (клас) + @Min(1) (властивість)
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

export function Sealed(constructor: Function) {
  Object.seal(constructor);
  Object.seal(constructor.prototype);
  console.log(`[SEALED] Клас ${constructor.name} запечатано.`);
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
