import { HotelRoom } from '../../src/variant5/task10_5_1';

describe('Variant 5 / Task 1: HotelRoom', () => {
  let room: HotelRoom;

  beforeEach(() => {
    room = new HotelRoom(101, 'Люкс');
  });

  test('roomNumber читається (readonly), isBooked спочатку false', () => {
    expect(room.roomNumber).toBe(101);
    expect(room.isBooked).toBe(false);
    // @ts-expect-error TS2540: readonly
    room.roomNumber = 5;
    // isBooked має лише геттер: помилка компіляції + TypeError у runtime (strict)
    expect(() => {
      // @ts-expect-error TS2540: isBooked — лише геттер
      room.isBooked = true;
    }).toThrow(TypeError);
    expect(room.isBooked).toBe(false);
  });

  test('book() переводить номер у стан "заброньовано"', () => {
    room.book();
    expect(room.isBooked).toBe(true);
  });

  test('повторне book() викидає помилку', () => {
    room.book();
    expect(() => room.book()).toThrow('Номер 101 вже заброньовано');
    expect(room.isBooked).toBe(true);
  });

  test('cancelBooking() повертає номер у доступний стан', () => {
    room.book();
    room.cancelBooking();
    expect(room.isBooked).toBe(false);
    expect(() => room.book()).not.toThrow(); // знову можна бронювати
  });

  test('cancelBooking() для вільного номера — помилка', () => {
    expect(() => room.cancelBooking()).toThrow('Номер 101 не заброньовано');
  });
});
