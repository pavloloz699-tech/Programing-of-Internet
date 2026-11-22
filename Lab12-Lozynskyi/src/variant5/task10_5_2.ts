// Варіант 5. Завдання 2: Абстрактний клас Service
export abstract class Service {
  abstract calculateServiceFee(): number;
  abstract getServiceDescription(): string;
}

export class CleaningService extends Service {
  constructor(public hours: number) {
    super();
  }
  calculateServiceFee(): number {
    return this.hours * 200; // 200 грн/год
  }
  getServiceDescription(): string {
    return `Прибирання (${this.hours} год)`;
  }
}

export class DiningService extends Service {
  constructor(public guests: number, public days: number) {
    super();
  }
  calculateServiceFee(): number {
    return this.guests * this.days * 350; // 350 грн за гостя на добу
  }
  getServiceDescription(): string {
    return `Харчування (${this.guests} гост., ${this.days} діб)`;
  }
}

export function calculateTotalBill(services: Service[]): number {
  return services.reduce((total, s) => total + s.calculateServiceFee(), 0);
}

const guestServices: Service[] = [new CleaningService(2), new DiningService(2, 3)];
guestServices.forEach(s => console.log(`${s.getServiceDescription()}: ${s.calculateServiceFee()} UAH`));
console.log(`Загальний рахунок: ${calculateTotalBill(guestServices)} UAH`);
