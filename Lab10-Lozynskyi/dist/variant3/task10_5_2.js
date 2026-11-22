"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ProjectModule = exports.ExamModule = exports.CourseModule = void 0;
// Варіант 3. Завдання 2: Абстрактний клас CourseModule
class CourseModule {
    title;
    constructor(title) {
        this.title = title;
    }
    print() {
        console.log(`${this.getModuleDetails()} -> підсумок: ${this.getFinalMark().toFixed(1)}`);
    }
}
exports.CourseModule = CourseModule;
class ExamModule extends CourseModule {
    score;
    constructor(title, score) {
        super(title);
        this.score = score;
    }
    getFinalMark() {
        return this.score;
    }
    getModuleDetails() {
        return `Іспит: ${this.title}`;
    }
}
exports.ExamModule = ExamModule;
class ProjectModule extends CourseModule {
    codeScore;
    defenseScore;
    constructor(title, codeScore, defenseScore) {
        super(title);
        this.codeScore = codeScore;
        this.defenseScore = defenseScore;
    }
    getFinalMark() {
        return this.codeScore * 0.6 + this.defenseScore * 0.4;
    }
    getModuleDetails() {
        return `Курсова робота: ${this.title}`;
    }
}
exports.ProjectModule = ProjectModule;
const modules = [new ExamModule("Алгоритми", 85), new ProjectModule("Веб-застосунок", 90, 80)];
modules.forEach(m => m.print());
