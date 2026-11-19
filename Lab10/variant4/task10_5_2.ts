// Варіант 4. Завдання 2: Абстрактний клас Publication
export abstract class Publication {
  constructor(public title: string) {}

  abstract getRentalPrice(days: number): number;
  abstract getSummary(): string;
}

export class Book extends Publication {
  constructor(title: string, public author: string, public pages: number) {
    super(title);
  }
  getRentalPrice(days: number): number {
    return days * 3; // 3 грн/день
  }
  getSummary(): string {
    return `Книга '${this.title}', автор: ${this.author}, ${this.pages} стор.`;
  }
}

export class Magazine extends Publication {
  constructor(title: string, public issueNumber: number) {
    super(title);
  }
  getRentalPrice(days: number): number {
    return days * 1.5; // 1.5 грн/день
  }
  getSummary(): string {
    return `Журнал '${this.title}', випуск №${this.issueNumber}`;
  }
}

const publications: Publication[] = [new Book("Кобзар", "Т. Шевченко", 320), new Magazine("Wired", 42)];
publications.forEach(p => console.log(`${p.getSummary()} — оренда за 7 днів: ${p.getRentalPrice(7)} UAH`));
