// Варіант 3. Завдання 2: Абстрактний клас CourseModule
export abstract class CourseModule {
  constructor(public title: string) {}

  abstract getFinalMark(): number;
  abstract getModuleDetails(): string;

  public print(): void {
    console.log(`${this.getModuleDetails()} -> підсумок: ${this.getFinalMark().toFixed(1)}`);
  }
}

export class ExamModule extends CourseModule {
  constructor(title: string, public score: number) {
    super(title);
  }
  getFinalMark(): number {
    return this.score;
  }
  getModuleDetails(): string {
    return `Іспит: ${this.title}`;
  }
}

export class ProjectModule extends CourseModule {
  constructor(title: string, public codeScore: number, public defenseScore: number) {
    super(title);
  }
  getFinalMark(): number {
    return this.codeScore * 0.6 + this.defenseScore * 0.4;
  }
  getModuleDetails(): string {
    return `Курсова робота: ${this.title}`;
  }
}

const modules: CourseModule[] = [new ExamModule("Алгоритми", 85), new ProjectModule("Веб-застосунок", 90, 80)];
modules.forEach(m => m.print());
