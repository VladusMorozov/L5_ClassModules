import { Department } from './Department.js';

export class Employee extends Department {
    #position;

    constructor(name = "Unknown", budget = 0, isActive = true, position = "Сотрудник") {
        super(name, budget, isActive);
        this.#position = position;
    }

    get position() {
        return this.#position;
    }

    set position(value) {
        if (typeof value === 'string' && value.trim() !== '') {
            this.#position = value.trim();
        } else {
            throw new Error('Должность должна быть непустой строкой');
        }
    }

    show() {
        console.log('=== Информация о сотруднике ===');
        console.log(`Имя: ${this.name}`);
        console.log(`Зарплата: ${this.budget} руб.`);
        console.log(`Активен: ${this.isActive ? 'Да' : 'Нет'}`);
        console.log(`Должность: ${this.#position}`);
        console.log('===============================');
    }

    delete() {
        this.#position = null;
        
        super.delete();
        console.log('Сотрудник удален');
    }

    copy() {
        return this;
    }

    static clone(employee) {
        return new Employee(employee.name, employee.budget, employee.isActive, employee.position);
    }

    promote() {
        if (this.#position === "Сотрудник") {
            this.#position = "Старший сотрудник";
            console.log(`${this.name} повышен до старшего сотрудника`);
        } else if (this.#position === "Старший сотрудник") {
            this.#position = "Руководитель";
            console.log(`${this.name} назначен руководителем`);
        } else {
            console.log(`${this.name} уже имеет высшую должность: ${this.#position}`);
        }
    }
}
