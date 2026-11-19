import { Publication, Book, Magazine } from '../../src/variant4/task10_5_2';

describe('Variant 4 / Task 2: Publication', () => {
  let book: Book;
  let magazine: Magazine;

  beforeEach(() => {
    book = new Book('Кобзар', 'Т. Шевченко', 320);
    magazine = new Magazine('Wired', 42);
  });

  test('Book: оренда за 7 днів = 21, опис', () => {
    expect(book.getRentalPrice(7)).toBe(21);
    expect(book.getSummary()).toBe("Книга 'Кобзар', автор: Т. Шевченко, 320 стор.");
  });

  test('Magazine: оренда за 7 днів = 10.5, опис', () => {
    expect(magazine.getRentalPrice(7)).toBe(10.5);
    expect(magazine.getSummary()).toBe("Журнал 'Wired', випуск №42");
  });

  test('0 днів — нульова вартість (edge case)', () => {
    expect(book.getRentalPrice(0)).toBe(0);
    expect(magazine.getRentalPrice(0)).toBe(0);
  });

  test('поліморфний обхід Publication[]', () => {
    const list: Publication[] = [book, magazine];
    expect(list.map(p => p.getRentalPrice(7))).toEqual([21, 10.5]);
    expect(list.reduce((s, p) => s + p.getRentalPrice(7), 0)).toBe(31.5);
  });
});
