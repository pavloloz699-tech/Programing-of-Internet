// Варіант 4. Завдання 1: Інкапсуляція — клас LibraryCard
export class LibraryCard {
  public static readonly MAX_BOOKS = 5;

  public readonly cardNumber: string;
  private _borrowedBooksCount: number = 0;
  protected ownerName: string;

  constructor(cardNumber: string, ownerName: string) {
    this.cardNumber = cardNumber;
    this.ownerName = ownerName;
  }

  get borrowedBooksCount(): number {
    return this._borrowedBooksCount;
  }

  public borrowBook(): void {
    if (this._borrowedBooksCount >= LibraryCard.MAX_BOOKS) {
      throw new Error(`Ліміт книг вичерпано (максимум ${LibraryCard.MAX_BOOKS})`);
    }
    this._borrowedBooksCount++;
  }

  public returnBook(): void {
    if (this._borrowedBooksCount <= 0) {
      throw new Error("Немає книг для повернення");
    }
    this._borrowedBooksCount--;
  }

  public getOwnerName(): string {
    return this.ownerName;
  }
}

const card = new LibraryCard("LC-001", "Оксана");
card.borrowBook();
card.borrowBook();
card.returnBook();
console.log(`Книг на руках у ${card.getOwnerName()}: ${card.borrowedBooksCount}`);
