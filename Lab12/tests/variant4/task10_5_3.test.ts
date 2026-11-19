import { LibraryService } from '../../src/variant4/task10_5_3';

describe('Variant 4 / Task 3: @ReadOnlyMethod', () => {
  let svc: LibraryService;

  beforeEach(() => {
    svc = new LibraryService();
  });

  test('декорований метод працює як раніше', () => {
    expect(svc.getLibraryName()).toBe('Центральна бібліотека');
  });

  test('дескриптор методу має writable === false', () => {
    const d = Object.getOwnPropertyDescriptor(LibraryService.prototype, 'getLibraryName');
    expect(d?.writable).toBe(false);
  });

  test('спроба перезаписати метод кидає TypeError (strict mode), метод не змінюється', () => {
    expect(() => {
      (svc as any).getLibraryName = () => 'Підміна';
    }).toThrow(TypeError);
    expect(svc.getLibraryName()).toBe('Центральна бібліотека');
  });

  test('метод не можна підмінити і через Object.defineProperty', () => {
    expect(() => {
      Object.defineProperty(LibraryService.prototype, 'getLibraryName', { value: () => 'Хак' });
    }).toThrow(TypeError);
    expect(svc.getLibraryName()).toBe('Центральна бібліотека');
  });

  test('недекорований метод можна перевизначити (контроль)', () => {
    (svc as any).getWorkingHours = () => 'ціле добу';
    expect(svc.getWorkingHours()).toBe('ціле добу');
  });
});
