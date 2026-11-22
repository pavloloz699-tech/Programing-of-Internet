import { Car } from '../../src/variant2/task10_5_4';

describe('Variant 2 / Task 4: @Range(0, 200)', () => {
  test.each([0, 120, 200])('швидкість %p у діапазоні приймається', (v) => {
    const car = new Car('Skoda', v);
    expect(car.speed).toBe(v);
  });

  test.each([-1, 201, 250])('швидкість %p поза діапазоном викидає помилку', (v) => {
    expect(() => new Car('Skoda', v)).toThrow(
      `Помилка валідації! Поле 'speed' має бути в діапазоні [0, 200]. Передано: ${v}`
    );
  });

  test('ізоляція: різні екземпляри мають власні значення', () => {
    const a = new Car('A', 50);
    const b = new Car('B', 150);
    expect(a.speed).toBe(50);
    expect(b.speed).toBe(150);
  });
});
