import { BookingApi } from '../../src/variant5/task10_5_3';

describe('Variant 5 / Task 3: @DeprecatedMessage', () => {
  let warnSpy: jest.SpyInstance;
  let api: BookingApi;

  beforeEach(() => {
    warnSpy = jest.spyOn(console, 'warn').mockImplementation(() => {});
    api = new BookingApi();
  });
  afterEach(() => warnSpy.mockRestore());

  test('при виклику виводиться попередження з префіксом', () => {
    api.oldReserve(101);
    expect(warnSpy).toHaveBeenCalledTimes(1);
    expect(warnSpy).toHaveBeenCalledWith('[УВАГА] Метод застарів: використовуйте reserveRoom()');
  });

  test('попередження виводиться при КОЖНОМУ виклику', () => {
    api.oldReserve(1);
    api.oldReserve(2);
    api.oldReserve(3);
    expect(warnSpy).toHaveBeenCalledTimes(3);
  });

  test('метод повертає свій результат', () => {
    expect(api.oldReserve(101)).toBe('Номер 101 зарезервовано (старий API)');
  });
});
