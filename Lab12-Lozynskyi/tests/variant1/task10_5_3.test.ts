import { OrderCalculator } from '../../src/variant1/task10_5_3';

describe('Variant 1 / Task 3: @LogResult', () => {
  let spy: jest.SpyInstance;
  let calc: OrderCalculator;

  beforeEach(() => {
    spy = jest.spyOn(console, 'log').mockImplementation(() => {});
    calc = new OrderCalculator();
  });
  afterEach(() => spy.mockRestore());

  test('метод повертає правильне значення (декоратор не ламає результат)', () => {
    expect(calc.calculateOrderTotal([100, 250, 50], 2)).toBe(800);
  });

  test('у консоль виводиться назва методу, час виклику та результат', () => {
    calc.calculateOrderTotal([100, 250, 50], 2);

    expect(spy).toHaveBeenCalledTimes(1);
    const [message, result] = spy.mock.calls[0];
    expect(message).toContain("Метод 'calculateOrderTotal'");
    expect(message).toMatch(/\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}/); // ISO-час
    expect(result).toBe(800);
  });

  test('значення за замовчуванням (quantity = 1) та порожній масив', () => {
    expect(calc.calculateOrderTotal([10, 20])).toBe(30);
    expect(calc.calculateOrderTotal([])).toBe(0);
  });
});
