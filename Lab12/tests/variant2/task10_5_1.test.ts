import { Vehicle } from '../../src/variant2/task10_5_1';

describe('Variant 2 / Task 1: Vehicle', () => {
  let car: Vehicle;

  beforeEach(() => {
    car = new Vehicle('VIN-001', 'Skoda', 10);
  });

  test('vin і fuelLevel доступні для читання; vin — readonly', () => {
    expect(car.vin).toBe('VIN-001');
    expect(car.fuelLevel).toBe(10);
    // @ts-expect-error TS2540: vin лише для читання (помилка компіляції)
    car.vin = 'X';
    // fuelLevel має лише геттер: компілятор забороняє, а у runtime (strict) буде TypeError
    expect(() => {
      // @ts-expect-error TS2540: fuelLevel має лише геттер
      car.fuelLevel = 50;
    }).toThrow(TypeError);
    expect(car.fuelLevel).toBe(10);
  });

  test('refuel додає пальне', () => {
    car.refuel(20);
    expect(car.fuelLevel).toBe(30);
  });

  test('refuel допускає заправку рівно до 60 л', () => {
    car.refuel(50);
    expect(car.fuelLevel).toBe(60);
  });

  test('refuel понад 60 л викидає помилку і не змінює рівень', () => {
    expect(() => car.refuel(51)).toThrow("Перевищено об'єм баку (60 л)");
    expect(car.fuelLevel).toBe(10);
  });

  test.each([0, -5])('refuel(%p) — некоректна кількість викидає помилку', (bad) => {
    expect(() => car.refuel(bad)).toThrow();
    expect(car.fuelLevel).toBe(10);
  });

  test('початковий рівень більший за бак викидає помилку', () => {
    expect(() => new Vehicle('VIN-2', 'Audi', 100)).toThrow();
  });
});
