// Варіант 3. Завдання 3: Декоратор методу @LogExecutionTime
export function LogExecutionTime(target: any, propertyKey: string, descriptor: PropertyDescriptor) {
  const originalMethod = descriptor.value;

  descriptor.value = function (...args: any[]) {
    const start = performance.now();
    const result = originalMethod.apply(this, args);
    const end = performance.now();
    console.log(`[LOG] Метод '${propertyKey}' виконано за ${(end - start).toFixed(3)} мс`);
    return result;
  };
  return descriptor;
}

export class RatingCalculator {
  // Рейтинг студентського потоку = середнє арифметичне оцінок усіх студентів
  @LogExecutionTime
  public calculateStreamRating(marks: number[]): number {
    if (marks.length === 0) return 0;
    return marks.reduce((a, b) => a + b, 0) / marks.length;
  }
}

const rc = new RatingCalculator();
console.log("Рейтинг потоку:", rc.calculateStreamRating([95, 80, 70, 100]));
