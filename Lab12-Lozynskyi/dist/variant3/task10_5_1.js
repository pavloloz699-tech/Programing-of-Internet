"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Student = void 0;
// Варіант 3. Завдання 1: Інкапсуляція — клас Student
class Student {
    constructor(studentId, fullName, gpa = 0) {
        this.grades = [];
        this.studentId = studentId;
        this.fullName = fullName;
        this._gpa = 0;
        this.gpa = gpa; // через сеттер
    }
    get gpa() {
        return this._gpa;
    }
    set gpa(val) {
        if (val < 0 || val > 100) {
            throw new Error("GPA повинен бути в межах від 0 до 100");
        }
        this._gpa = val;
    }
    // Додає оцінку та перераховує середній бал
    addGrade(grade) {
        if (grade < 0 || grade > 100) {
            throw new Error("Оцінка повинна бути в межах від 0 до 100");
        }
        this.grades.push(grade);
        const sum = this.grades.reduce((acc, g) => acc + g, 0);
        this._gpa = sum / this.grades.length;
    }
    getFullName() {
        return this.fullName;
    }
}
exports.Student = Student;
const student = new Student(1, "Іваненко Іван");
student.addGrade(90);
student.addGrade(80);
console.log(`${student.getFullName()}: GPA = ${student.gpa}`);
