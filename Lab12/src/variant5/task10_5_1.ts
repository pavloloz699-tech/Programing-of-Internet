// Варіант 5. Завдання 1: Інкапсуляція — клас HotelRoom
export class HotelRoom {
  public readonly roomNumber: number;
  private _isBooked: boolean = false;
  protected roomType: string;

  constructor(roomNumber: number, roomType: string) {
    this.roomNumber = roomNumber;
    this.roomType = roomType;
  }

  get isBooked(): boolean {
    return this._isBooked;
  }

  public book(): void {
    if (this._isBooked) {
      throw new Error(`Номер ${this.roomNumber} вже заброньовано`);
    }
    this._isBooked = true;
  }

  public cancelBooking(): void {
    if (!this._isBooked) {
      throw new Error(`Номер ${this.roomNumber} не заброньовано`);
    }
    this._isBooked = false;
  }

  public getRoomType(): string {
    return this.roomType;
  }
}

const room = new HotelRoom(101, "Люкс");
room.book();
console.log(`Номер ${room.roomNumber} (${room.getRoomType()}) заброньовано: ${room.isBooked}`);
