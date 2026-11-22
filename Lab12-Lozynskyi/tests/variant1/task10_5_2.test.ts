import { CourierDelivery, PostOfficeDelivery, Delivery } from '../../src/variant1/task10_5_2';

describe('Variant 1 / Task 2: Delivery (Абстрактні класи)', () => {
  let courier: CourierDelivery;
  let post: PostOfficeDelivery;

  beforeEach(() => {
    courier = new CourierDelivery(12);
    post = new PostOfficeDelivery(3);
  });

  test('CourierDelivery: вартість = 50 + 10 * км, термін 1 день', () => {
    expect(courier.calculateCost()).toBe(170);
    expect(courier.getEstimatedDays()).toBe(1);
  });

  test('PostOfficeDelivery: вартість = 30 + 15 * кг, термін 5 днів', () => {
    expect(post.calculateCost()).toBe(75);
    expect(post.getEstimatedDays()).toBe(5);
  });

  test('нульова відстань/вага дає лише базову ставку (edge case)', () => {
    expect(new CourierDelivery(0).calculateCost()).toBe(50);
    expect(new PostOfficeDelivery(0).calculateCost()).toBe(30);
  });

  test('масив Delivery[] поліморфно викликає printDeliveryInfo()', () => {
    const spy = jest.spyOn(console, 'log').mockImplementation(() => {});
    const list: Delivery[] = [courier, post];

    list.forEach(d => d.printDeliveryInfo());

    expect(spy).toHaveBeenCalledTimes(2);
    expect(spy).toHaveBeenNthCalledWith(1, "Доставка: Кур'єр | Вартість: 170 UAH | Термін: 1 дн.");
    expect(spy).toHaveBeenNthCalledWith(2, 'Доставка: Пошта | Вартість: 75 UAH | Термін: 5 дн.');
    spy.mockRestore();
  });
});
