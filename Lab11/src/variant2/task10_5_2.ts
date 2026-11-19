// Варіант 2. Завдання 2: Абстрактний клас TransportTask
export abstract class TransportTask {
  constructor(public name: string, public distanceKm: number) {}

  abstract calculateTravelTime(): number; // години
  abstract calculateFuelConsumption(): number; // літри

  public printInfo(): void {
    console.log(
      `${this.name}: ${this.distanceKm} км, час ${this.calculateTravelTime().toFixed(2)} год, ` +
        `пальне ${this.calculateFuelConsumption().toFixed(2)} л`
    );
  }
}

export class TruckTask extends TransportTask {
  constructor(distanceKm: number, public loadTons: number) {
    super("Вантажний рейс", distanceKm);
  }
  calculateTravelTime(): number {
    return this.distanceKm / 60; // середня швидкість 60 км/год
  }
  calculateFuelConsumption(): number {
    // 25 л/100 км + 2 л/100 км за кожну тонну вантажу
    return (this.distanceKm / 100) * (25 + this.loadTons * 2);
  }
}

export class PassengerTask extends TransportTask {
  constructor(distanceKm: number, public passengers: number) {
    super("Пасажирський рейс", distanceKm);
  }
  calculateTravelTime(): number {
    return this.distanceKm / 90; // середня швидкість 90 км/год
  }
  calculateFuelConsumption(): number {
    return (this.distanceKm / 100) * 8; // 8 л/100 км
  }
}

const tasks: TransportTask[] = [new TruckTask(300, 5), new PassengerTask(180, 20)];
tasks.forEach(t => t.printInfo());
