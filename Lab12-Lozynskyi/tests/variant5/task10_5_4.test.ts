import { BookingRoom } from '../../src/variant5/task10_5_4';

describe('Variant 5 / Task 4: @Sealed та @Min(1)', () => {
  let room: BookingRoom;

  beforeEach(() => {
    jest.spyOn(console, 'log').mockImplementation(() => {});
    room = new BookingRoom(101, 2);
  });
  afterEach(() => jest.restoreAllMocks());

  test('@Sealed: Object.isSealed(room) === true', () => {
    expect(Object.isSealed(room)).toBe(true);
  });

  test('@Sealed: додавання нової властивості заборонено (strict mode)', () => {
    expect(() => {
      (room as any).extra = 1;
    }).toThrow(TypeError);
  });

  test('@Sealed: існуючі властивості змінювати можна', () => {
    room.roomNumber = 202;
    expect(room.roomNumber).toBe(202);
  });

  test.each([1, 2, 10])('@Min(1): %p гостей приймається', (g) => {
    room.guests = g;
    expect(room.guests).toBe(g);
  });

  test.each([0, -1])('@Min(1): %p гостей викидає помилку', (g) => {
    expect(() => new BookingRoom(1, g)).toThrow(
      `Помилка валідації! Поле 'guests' не може бути меншим за 1. Передано: ${g}`
    );
  });

  test('ізоляція: екземпляри не ділять спільний стан', () => {
    const other = new BookingRoom(102, 5);
    expect(room.guests).toBe(2);
    expect(other.guests).toBe(5);
  });
});
