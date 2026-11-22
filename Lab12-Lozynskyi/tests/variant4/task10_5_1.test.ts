import { LibraryCard } from '../../src/variant4/task10_5_1';

describe('Variant 4 / Task 1: LibraryCard', () => {
  let card: LibraryCard;

  beforeEach(() => {
    card = new LibraryCard('LC-001', 'Оксана');
  });

  test('cardNumber читається і є readonly', () => {
    expect(card.cardNumber).toBe('LC-001');
    // @ts-expect-error TS2540: readonly
    card.cardNumber = 'LC-999';
  });

  test('borrowBook збільшує лічильник до ліміту (5)', () => {
    for (let i = 1; i <= 5; i++) {
      card.borrowBook();
      expect(card.borrowedBooksCount).toBe(i);
    }
  });

  test('6-та книга викидає помилку, лічильник залишається 5', () => {
    for (let i = 0; i < 5; i++) card.borrowBook();
    expect(() => card.borrowBook()).toThrow('Ліміт книг вичерпано (максимум 5)');
    expect(card.borrowedBooksCount).toBe(5);
  });

  test('returnBook зменшує лічильник', () => {
    card.borrowBook();
    card.borrowBook();
    card.returnBook();
    expect(card.borrowedBooksCount).toBe(1);
  });

  test('returnBook при 0 книг — помилка, лічильник не стає від\'ємним', () => {
    expect(() => card.returnBook()).toThrow();
    expect(card.borrowedBooksCount).toBe(0);
  });
});
