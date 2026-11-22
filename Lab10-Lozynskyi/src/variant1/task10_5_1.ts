// Варіант 1. Завдання 1: Інкапсуляція — клас Product
export class Product {
  public readonly id: number;
  private _price: number;
  protected name: string;

  constructor(id: number, name: string, price: number) {
    this.id = id;
    this.name = name;
    this._price = price;
    this.price = price; // проходимо через сеттер -> валідація
  }

  get price(): number {
    return this._price;
  }

  set price(value: number) {
    if (value <= 0) {
      throw new Error("Ціна повинна бути більшою за 0");
    }
    this._price = value;
  }

  // Застосування знижки у відсотках
  public applyDiscount(percent: number): void {
    this._price = this._price * (1 - percent / 100);
  }

  public getName(): string {
    return this.name;
  }
}

const laptop = new Product(1, "Ноутбук", 28000);
laptop.applyDiscount(10);
console.log(`Ціна ${laptop.getName()} після знижки: ${laptop.price}`);
