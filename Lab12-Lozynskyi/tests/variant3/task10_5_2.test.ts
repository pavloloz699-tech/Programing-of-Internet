import { CourseModule, ExamModule, ProjectModule } from '../../src/variant3/task10_5_2';

describe('Variant 3 / Task 2: CourseModule', () => {
  let exam: ExamModule;
  let project: ProjectModule;

  beforeEach(() => {
    exam = new ExamModule('Алгоритми', 85);
    project = new ProjectModule('Веб-застосунок', 90, 80);
  });

  test('ExamModule: підсумок = оцінка іспиту, деталі', () => {
    expect(exam.getFinalMark()).toBe(85);
    expect(exam.getModuleDetails()).toBe('Іспит: Алгоритми');
  });

  test('ProjectModule: підсумок = 0.6*код + 0.4*захист = 86', () => {
    expect(project.getFinalMark()).toBeCloseTo(86, 5);
    expect(project.getModuleDetails()).toBe('Курсова робота: Веб-застосунок');
  });

  test('граничні значення: 0 та 100', () => {
    expect(new ProjectModule('x', 100, 100).getFinalMark()).toBeCloseTo(100, 5);
    expect(new ProjectModule('x', 0, 0).getFinalMark()).toBe(0);
  });

  test('поліморфний обхід масиву CourseModule[]', () => {
    const modules: CourseModule[] = [exam, project];
    const marks = modules.map(m => m.getFinalMark());
    expect(marks[0]).toBe(85);
    expect(marks[1]).toBeCloseTo(86, 5);
    expect(modules.map(m => m.getModuleDetails())).toEqual([
      'Іспит: Алгоритми',
      'Курсова робота: Веб-застосунок'
    ]);
  });
});
