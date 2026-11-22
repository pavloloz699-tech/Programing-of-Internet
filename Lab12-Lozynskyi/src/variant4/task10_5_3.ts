// Варіант 4. Завдання 3: Декоратор методу @ReadOnlyMethod
export function ReadOnlyMethod(target: any, propertyKey: string, descriptor: PropertyDescriptor) {
  descriptor.writable = false; // метод більше не можна перезаписати
  descriptor.configurable = false; // і перевизначити через Object.defineProperty
  return descriptor;
}

export class LibraryService {
  @ReadOnlyMethod
  public getLibraryName(): string {
    return "Центральна бібліотека";
  }

  public getWorkingHours(): string {
    return "09:00-18:00";
  }
}

const svc = new LibraryService();
console.log(svc.getLibraryName());
try {
  (svc as any).getLibraryName = () => "Підміна";
} catch (e: any) {
  console.error("Отримано виключення:", e.message);
}
console.log(svc.getLibraryName());
