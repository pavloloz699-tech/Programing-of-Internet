import { Product } from '../../src/variant1/task10_5_1';

describe('Variant 1 / Task 1: Product (Інкапсуляція)', () => {
  let product: Product;

  beforeEach(() => {
    // Arrange: свіжий об'єкт перед кожним тестом
    product = new Product(1, 'Ноутбук', 1000);
  });

  test('id можна зчитати, а його перевизначення — помилка компіляції', () => {
    // Assert
    expect(product.id).toBe(1);
    // @ts-expect-error TS2540: readonly-властивість не можна перезаписати
    product.id = 2;
  });

  test('set price встановлює коректну ціну', () => {
    product.price = 1500;
    expect(product.price).toBe(1500);
  });

  test.each([0, -1, -500])('set price(%p) викидає помилку', (bad) => {
    expect(() => {
      product.price = bad;
    }).toThrow('Ціна повинна бути більшою за 0');
    expect(product.price).toBe(1000); // стара ціна не змінилась
  });

  test('конструктор із некоректною ціною викидає помилку', () => {
    expect(() => new Product(2, 'Брак', 0)).toThrow();
  });

  test('applyDiscount(10) знижує ціну на 10%', () => {
    product.applyDiscount(10);
    expect(product.price).toBeCloseTo(900, 5);
  });

  test.each([-10, 0, 100, 150])('applyDiscount(%p) — некоректний відсоток викидає помилку', (bad) => {
    expect(() => product.applyDiscount(bad)).toThrow();
    expect(product.price).toBe(1000);
  });
});
