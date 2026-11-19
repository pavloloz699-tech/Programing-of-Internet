import { RatingCalculator } from '../../src/variant3/task10_5_3';

describe('Variant 3 / Task 3: @LogExecutionTime', () => {
  let logSpy: jest.SpyInstance;
  let calc: RatingCalculator;

  beforeEach(() => {
    logSpy = jest.spyOn(console, 'log').mockImplementation(() => {});
    calc = new RatingCalculator();
  });
  afterEach(() => {
    logSpy.mockRestore();
    jest.restoreAllMocks();
  });

  test('метод повертає середній рейтинг потоку', () => {
    expect(calc.calculateStreamRating([95, 80, 70, 100])).toBe(86.25);
    expect(calc.calculateStreamRating([])).toBe(0);
  });

  test('час виміряно через performance.now() (рівно два виклики)', () => {
    const nowSpy = jest.spyOn(performance, 'now');
    calc.calculateStreamRating([1, 2, 3]);
    expect(nowSpy).toHaveBeenCalledTimes(2);
  });

  test('результат вимірювання логується у форматі "виконано за X.XXX мс"', () => {
    calc.calculateStreamRating([1, 2, 3]);
    expect(logSpy).toHaveBeenCalledTimes(1);
    expect(logSpy.mock.calls[0][0]).toMatch(
      /^\[LOG\] Метод 'calculateStreamRating' виконано за \d+\.\d{3} мс$/
    );
  });
});
