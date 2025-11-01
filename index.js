import { Employee } from './Employee.js';

function log(message) {
    console.log(message);
    const output = document.getElementById('console-output');
    output.textContent += message + '\n';
}

function clearConsole() {
    console.clear();
    document.getElementById('console-output').textContent = '';
}

function runDemo() {
    clearConsole();
    
    log('=== ДЕМОНСТРАЦИЯ КЛАССОВ DEPARTMENT И EMPLOYEE ===\n');
    
    try {
        log('1. Создание двух сотрудников:');
        const employee1 = new Employee('Иван Петров', 50000, true, 'Разработчик');
        const employee2 = new Employee('Мария Сидорова', 45000, true, 'Аналитик');
        
        log('\n2. Вызов метода show() для первого сотрудника:');
        employee1.show();
        
        log('\n3. Вызов метода show() для второго сотрудника:');
        employee2.show();
        
        log('\n4. Демонстрация геттеров и сеттеров:');
        log(`Имя первого сотрудника: ${employee1.name}`);
        log(`Зарплата второго сотрудника: ${employee2.budget} руб.`);
        log(`Должность первого сотрудника: ${employee1.position}`);
        
        log('\n5. Изменение свойств через сеттеры:');
        employee1.budget = 60000;
        employee2.name = 'Мария Иванова';
        employee1.position = 'Старший разработчик';
        log('Свойства изменены!');
        
        log('\n6. Демонстрация метода getExpenses():');
        employee1.getExpenses();
        employee2.getExpenses();
        
        log('\n7. Демонстрация метода promote():');
        employee1.promote();
        employee2.promote();
        
        log('\n8. Демонстрация статичного метода clone():');
        const clonedEmployee = Employee.clone(employee1);
        log('Клонированный сотрудник:');
        clonedEmployee.show();
        
        log('\n9. Сравнение оригинального и клонированного объекта:');
        log(`employee1 === clonedEmployee: ${employee1 === clonedEmployee}`);
        log(`employee1.name === clonedEmployee.name: ${employee1.name === clonedEmployee.name}`);
        
        log('\n10. Демонстрация метода copy():');
        const copiedEmployee = employee2.copy();
        log(`employee2 === copiedEmployee: ${employee2 === copiedEmployee}`);
        
        log('\n11. Демонстрация метода delete():');
        log('Удаляем первого сотрудника:');
        employee1.delete();
        
        log('\n12. Попытка использовать удаленный объект:');
        try {
            employee1.show();
        } catch (error) {
            log(`Ошибка: ${error.message}`);
        }
        
        log('\n=== ДЕМОНСТРАЦИЯ ЗАВЕРШЕНА ===');
        
    } catch (error) {
        log(`Ошибка: ${error.message}`);
        console.error(error);
    }
}

window.runDemo = runDemo;
window.clearConsole = clearConsole;

document.addEventListener('DOMContentLoaded', function() {
    log('Страница загружена. Нажмите "Запустить демонстрацию" для начала.');
});
