import { Service, CleaningService, DiningService, calculateTotalBill } from '../../src/variant5/task10_5_2';

describe('Variant 5 / Task 2: Service', () => {
  let cleaning: CleaningService;
  let dining: DiningService;

  beforeEach(() => {
    cleaning = new CleaningService(2);
    dining = new DiningService(2, 3);
  });

  test('CleaningService: 2 год * 200 = 400, опис', () => {
    expect(cleaning.calculateServiceFee()).toBe(400);
    expect(cleaning.getServiceDescription()).toBe('Прибирання (2 год)');
  });

  test('DiningService: 2 гості * 3 доби * 350 = 2100, опис', () => {
    expect(dining.calculateServiceFee()).toBe(2100);
    expect(dining.getServiceDescription()).toBe('Харчування (2 гост., 3 діб)');
  });

  test('загальний рахунок по масиву Service[] = 2500', () => {
    const services: Service[] = [cleaning, dining];
    expect(calculateTotalBill(services)).toBe(2500);
  });

  test('порожній масив дає 0 (edge case)', () => {
    expect(calculateTotalBill([])).toBe(0);
  });
});
