// Варіант 3. Завдання 1: Інкапсуляція — клас Student
export class Student {
  public readonly studentId: number;
  private _gpa: number;
  protected fullName: string;
  private grades: number[] = [];

  constructor(studentId: number, fullName: string, gpa: number = 0) {
    this.studentId = studentId;
    this.fullName = fullName;
    this._gpa = 0;
    this.gpa = gpa; // через сеттер
  }

  get gpa(): number {
    return this._gpa;
  }

  set gpa(val: number) {
    if (val < 0 || val > 100) {
      throw new Error("GPA повинен бути в межах від 0 до 100");
    }
    this._gpa = val;
  }

  // Додає оцінку та перераховує середній бал
  public addGrade(grade: number): void {
    if (grade < 0 || grade > 100) {
      throw new Error("Оцінка повинна бути в межах від 0 до 100");
    }
    this.grades.push(grade);
    const sum = this.grades.reduce((acc, g) => acc + g, 0);
    this._gpa = sum / this.grades.length;
  }

  public getFullName(): string {
    return this.fullName;
  }
}

const student = new Student(1, "Іваненко Іван");
student.addGrade(90);
student.addGrade(80);
console.log(`${student.getFullName()}: GPA = ${student.gpa}`);
