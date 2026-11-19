// Варіант 2. Завдання 3: Декоратор методу @CatchError
export function CatchError(target: any, propertyKey: string, descriptor: PropertyDescriptor) {
  const originalMethod = descriptor.value;

  descriptor.value = function (...args: any[]) {
    try {
      return originalMethod.apply(this, args);
    } catch (error: any) {
      console.error(`[CatchError] Помилка у методі '${propertyKey}': ${error.message}`);
      return undefined; // програма продовжує роботу
    }
  };
  return descriptor;
}

export class RiskyService {
  @CatchError
  public failingMethod(): void {
    throw new Error("Щось пішло не так");
  }

  @CatchError
  public safeMethod(a: number, b: number): number {
    return a + b;
  }
}

const service = new RiskyService();
service.failingMethod();
console.log("Програма продовжує виконання. 2 + 3 =", service.safeMethod(2, 3));
