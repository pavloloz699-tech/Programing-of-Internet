// Варіант 1. Завдання 3: Декоратор методу @LogResult
export function LogResult(target: any, propertyKey: string, descriptor: PropertyDescriptor) {
  const originalMethod = descriptor.value;

  descriptor.value = function (...args: any[]) {
    const result = originalMethod.apply(this, args);
    const time = new Date().toISOString();
    console.log(`[LogResult] Метод '${propertyKey}' викликано о ${time}. Результат:`, result);
    return result;
  };
  return descriptor;
}

export class OrderCalculator {
  @LogResult
  public calculateOrderTotal(prices: number[], quantity: number = 1): number {
    return prices.reduce((sum, p) => sum + p, 0) * quantity;
  }
}

const calc = new OrderCalculator();
calc.calculateOrderTotal([100, 250, 50], 2);
