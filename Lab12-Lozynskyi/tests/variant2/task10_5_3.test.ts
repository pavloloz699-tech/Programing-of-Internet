import { RiskyService } from '../../src/variant2/task10_5_3';

describe('Variant 2 / Task 3: @CatchError', () => {
  let errSpy: jest.SpyInstance;
  let service: RiskyService;

  beforeEach(() => {
    errSpy = jest.spyOn(console, 'error').mockImplementation(() => {});
    service = new RiskyService();
  });
  afterEach(() => errSpy.mockRestore());

  test('помилка всередині методу перехоплюється (тест не падає)', () => {
    expect(() => service.failingMethod()).not.toThrow();
  });

  test('помилка виводиться через console.error', () => {
    service.failingMethod();
    expect(errSpy).toHaveBeenCalledTimes(1);
    expect(errSpy).toHaveBeenCalledWith(
      "[CatchError] Помилка у методі 'failingMethod': Щось пішло не так"
    );
  });

  test('успішний метод працює як раніше і нічого не логує як помилку', () => {
    expect(service.safeMethod(2, 3)).toBe(5);
    expect(errSpy).not.toHaveBeenCalled();
  });

  test('програма продовжує виконання після перехопленої помилки', () => {
    service.failingMethod();
    expect(service.safeMethod(1, 1)).toBe(2);
  });
});
