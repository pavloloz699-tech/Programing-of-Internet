import { StudentName } from '../../src/variant3/task10_5_4';

describe('Variant 3 / Task 4: @MinLength', () => {
  test('довжина >= length приймається (включно з межею)', () => {
    const n = new StudentName('Олег', 'Бо'); // firstName>=3, lastName>=2
    expect(n.firstName).toBe('Олег');
    expect(n.lastName).toBe('Бо');
  });

  test('занадто коротке ім\'я викидає помилку', () => {
    expect(() => new StudentName('Іо', 'Бойко')).toThrow(
      "Помилка валідації! Поле 'firstName' має містити щонайменше 3 символи. Передано: 'Іо'"
    );
  });

  test('занадто коротке прізвище викидає помилку', () => {
    expect(() => new StudentName('Олег', 'Я')).toThrow(/lastName/);
  });

  test('порожній рядок — помилка (edge case)', () => {
    expect(() => new StudentName('', 'Бойко')).toThrow();
  });

  test('ізоляція: екземпляри не ділять спільний стан', () => {
    const a = new StudentName('Андрій', 'Мельник');
    const b = new StudentName('Богдан', 'Ткач');
    expect(a.firstName).toBe('Андрій');
    expect(b.firstName).toBe('Богдан');
  });
});
