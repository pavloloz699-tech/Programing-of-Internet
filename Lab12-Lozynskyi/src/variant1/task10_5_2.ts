// Варіант 1. Завдання 2: Абстрактний клас Delivery
export abstract class Delivery {
  constructor(public name: string) {}

  abstract calculateCost(): number;
  abstract getEstimatedDays(): number;

  public printDeliveryInfo(): void {
    console.log(
      `Доставка: ${this.name} | Вартість: ${this.calculateCost()} UAH | Термін: ${this.getEstimatedDays()} дн.`
    );
  }
}

export class CourierDelivery extends Delivery {
  constructor(public distanceKm: number) {
    super("Кур'єр");
  }
  calculateCost(): number {
    return 50 + this.distanceKm * 10; // базова ставка + 10 грн/км
  }
  getEstimatedDays(): number {
    return 1;
  }
}

export class PostOfficeDelivery extends Delivery {
  constructor(public weightKg: number) {
    super("Пошта");
  }
  calculateCost(): number {
    return 30 + this.weightKg * 15; // базова ставка + 15 грн/кг
  }
  getEstimatedDays(): number {
    return 5;
  }
}

const deliveries: Delivery[] = [new CourierDelivery(12), new PostOfficeDelivery(3)];
deliveries.forEach(d => d.printDeliveryInfo());
