import { Student } from '../../src/variant3/task10_5_1';

describe('Variant 3 / Task 1: Student', () => {
  let s: Student;

  beforeEach(() => {
    s = new Student(7, 'Іваненко Іван');
  });

  test('studentId читається і є readonly', () => {
    expect(s.studentId).toBe(7);
    // @ts-expect-error TS2540: readonly
    s.studentId = 8;
  });

  test.each([0, 50, 100])('set gpa(%p) у межах [0, 100] приймається', (v) => {
    s.gpa = v;
    expect(s.gpa).toBe(v);
  });

  test.each([-1, 100.5, 101])('set gpa(%p) поза межами викидає помилку', (v) => {
    expect(() => { s.gpa = v; }).toThrow('GPA повинен бути в межах від 0 до 100');
  });

  test('addGrade перераховує середній бал', () => {
    s.addGrade(90);
    expect(s.gpa).toBe(90);
    s.addGrade(80);
    expect(s.gpa).toBe(85);
    s.addGrade(100);
    expect(s.gpa).toBeCloseTo(90, 5);
  });

  test.each([-5, 101])('addGrade(%p) — некоректна оцінка викидає помилку, GPA не змінюється', (bad) => {
    s.addGrade(80);
    expect(() => s.addGrade(bad)).toThrow();
    expect(s.gpa).toBe(80);
  });
});
