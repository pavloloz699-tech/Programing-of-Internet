import { BookEdition } from '../../src/variant4/task10_5_4';

describe('Variant 4 / Task 4: @Min(1450)', () => {
  test.each([1450, 1840, 2024])('рік %p приймається', (y) => {
    expect(new BookEdition('Книга', y).year).toBe(y);
  });

  test.each([1449, 1200, 0])('рік %p викидає помилку валідації', (y) => {
    expect(() => new BookEdition('Книга', y)).toThrow(
      `Помилка валідації! Поле 'year' не може бути меншим за 1450. Передано: ${y}`
    );
  });

  test('ізоляція: екземпляри не ділять спільний стан', () => {
    const a = new BookEdition('A', 1500);
    const b = new BookEdition('B', 2000);
    expect(a.year).toBe(1500);
    expect(b.year).toBe(2000);
  });
});
