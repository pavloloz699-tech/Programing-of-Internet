// Варіант 5. Завдання 3: Фабрика декораторів методу @DeprecatedMessage(message)
export function DeprecatedMessage(message: string) {
  return function (target: any, propertyKey: string, descriptor: PropertyDescriptor) {
    const originalMethod = descriptor.value;
    descriptor.value = function (...args: any[]) {
      console.warn(`[УВАГА] Метод застарів: ${message}`);
      return originalMethod.apply(this, args);
    };
    return descriptor;
  };
}

export class BookingApi {
  @DeprecatedMessage("використовуйте reserveRoom()")
  public oldReserve(roomNumber: number): string {
    return `Номер ${roomNumber} зарезервовано (старий API)`;
  }
}

const api = new BookingApi();
console.log(api.oldReserve(101));
