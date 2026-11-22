import { StockItem } from '../../src/variant1/task10_5_4';

describe('Variant 1 / Task 4: @Max(1000)', () => {
  test('присвоєння значення в межах ліміту та рівного ліміту', () => {
    const item = new StockItem('Мишка', 500);
    expect(item.quantity).toBe(500);
    item.quantity = 1000; // межа
    expect(item.quantity).toBe(1000);
  });

  test('значення більше maxValue викидає точну помилку', () => {
    expect(() => new StockItem('Клавіатура', 1001)).toThrow(
      "Помилка валідації! Поле 'quantity' не може бути більшим за 1000. Передано: 1001"
    );
  });

  test('невдале присвоєння не змінює попереднє значення', () => {
    const item = new StockItem('Мишка', 10);
    expect(() => { item.quantity = 5000; }).toThrow();
    expect(item.quantity).toBe(10);
  });

  test('ізоляція: різні екземпляри не ділять спільний стан', () => {
    const a = new StockItem('A', 100);
    const b = new StockItem('B', 900);
    expect(a.quantity).toBe(100);
    expect(b.quantity).toBe(900);
  });
});
