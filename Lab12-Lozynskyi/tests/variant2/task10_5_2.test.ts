import { TransportTask, TruckTask, PassengerTask } from '../../src/variant2/task10_5_2';

describe('Variant 2 / Task 2: TransportTask', () => {
  let truck: TruckTask;
  let bus: PassengerTask;

  beforeEach(() => {
    truck = new TruckTask(300, 5);
    bus = new PassengerTask(180, 20);
  });

  test('TruckTask: час = 300/60 = 5 год; пальне = 3 * (25 + 5*2) = 105 л', () => {
    expect(truck.calculateTravelTime()).toBeCloseTo(5, 5);
    expect(truck.calculateFuelConsumption()).toBeCloseTo(105, 5);
  });

  test('PassengerTask: час = 180/90 = 2 год; пальне = 1.8 * 8 = 14.4 л', () => {
    expect(bus.calculateTravelTime()).toBeCloseTo(2, 5);
    expect(bus.calculateFuelConsumption()).toBeCloseTo(14.4, 5);
  });

  test('нульова відстань → нульові час і витрата (edge case)', () => {
    const t = new TruckTask(0, 10);
    expect(t.calculateTravelTime()).toBe(0);
    expect(t.calculateFuelConsumption()).toBe(0);
  });

  test('масив TransportTask[] обробляється поліморфно', () => {
    const tasks: TransportTask[] = [truck, bus];
    const totalFuel = tasks.reduce((s, t) => s + t.calculateFuelConsumption(), 0);
    expect(totalFuel).toBeCloseTo(119.4, 5);
    expect(tasks.map(t => t.name)).toEqual(['Вантажний рейс', 'Пасажирський рейс']);
  });
});
