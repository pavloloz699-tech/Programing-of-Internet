// Варіант 2. Завдання 1: Інкапсуляція — клас Vehicle
export class Vehicle {
  public static readonly TANK_CAPACITY = 60; // літрів

  public readonly vin: string;
  private _fuelLevel: number;
  protected brand: string;

  constructor(vin: string, brand: string, initialFuel: number = 0) {
    this.vin = vin;
    this.brand = brand;
    this._fuelLevel = initialFuel;
  }

  get fuelLevel(): number {
    return this._fuelLevel;
  }

  public refuel(amount: number): void {
    if (this._fuelLevel + amount > Vehicle.TANK_CAPACITY) {
      throw new Error(`Перевищено об'єм баку (${Vehicle.TANK_CAPACITY} л)`);
    }
    this._fuelLevel += amount;
  }

  public getBrand(): string {
    return this.brand;
  }
}

const car = new Vehicle("WVWZZZ1JZXW000001", "Volkswagen", 10);
car.refuel(30);
console.log(`Рівень пального ${car.getBrand()}: ${car.fuelLevel} л`);
