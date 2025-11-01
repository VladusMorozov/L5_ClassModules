export class Department {
    #name;
    #budget;
    #isActive;

    constructor(name = "Unknown", budget = 0, isActive = true) {
        this.#name = name;
        this.#budget = budget;
        this.#isActive = isActive;
    }

    get name() {
        return this.#name;
    }

    get budget() {
        return this.#budget;
    }

    get isActive() {
        return this.#isActive;
    }

    set name(value) {
        if (typeof value === 'string' && value.trim() !== '') {
            this.#name = value.trim();
        } else {
            throw new Error('Название отдела должно быть непустой строкой');
        }
    }

    set budget(value) {
        if (typeof value === 'number' && value >= 0) {
            this.#budget = value;
        } else {
            throw new Error('Бюджет должен быть неотрицательным числом');
        }
    }

    set isActive(value) {
        if (typeof value === 'boolean') {
            this.#isActive = value;
        } else {
            throw new Error('isActive должно быть булевым значением');
        }
    }

    show() {
        console.log('=== Информация об отделе ===');
        console.log(`Название: ${this.#name}`);
        console.log(`Бюджет: ${this.#budget} руб.`);
        console.log(`Активен: ${this.#isActive ? 'Да' : 'Нет'}`);
        console.log('============================');
    }

    delete() {
        this.#name = null;
        this.#budget = null;
        this.#isActive = null;
        
        this.show = () => { throw new Error('Объект удален'); };
        this.delete = () => { throw new Error('Объект уже удален'); };
        this.copy = () => { throw new Error('Объект удален'); };
        
        console.log('Отдел удален');
    }

    copy() {
        return this;
    }

    #calculateExpenses() {
        const baseExpenses = this.#budget * 0.7;
        console.log(`${this.#name}: базовые расходы составляют ${baseExpenses} руб.`);
        return baseExpenses;
    }

    getExpenses() {
        return this.#calculateExpenses();
    }

    static clone(department) {
        return new Department(department.name, department.budget, department.isActive);
    }
}
