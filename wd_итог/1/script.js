const taskInput = document.getElementById('taskInput');   // поле ввода задачи
const addTaskBtn = document.getElementById('addTaskBtn'); // кнопка "Добавить"
const taskList = document.getElementById('taskList');     // список <ul>

// НОВОЕ: функция сохранения всех задач в localStorage
function saveTasks() {
    const tasks = [];  // здесь будем собирать задачи
    // перебираем все <li> в списке
    taskList.querySelectorAll('li').forEach(function (li) {
        tasks.push({
            text: li.firstChild.textContent,          // текст задачи (span)
            completed: li.classList.contains('completed') // выполнена или нет
        });
    });
    // превращаем массив в строку и сохраняем
    localStorage.setItem('tasks', JSON.stringify(tasks));
}

// НОВОЕ: функция создания задачи (вынесли из обработчика, чтобы использовать при загрузке)
function createTask(taskText, isCompleted) {
    const li = document.createElement('li');
    li.textContent = taskText;

    // если задача была выполнена — сразу ставим класс
    if (isCompleted) {
        li.classList.add('completed');
    }

    // клик по задаче переключает "выполнено"
    li.addEventListener('click', function () {
        li.classList.toggle('completed');
        saveTasks();  // НОВОЕ: сохраняем после изменения
    });

    // создаём кнопку удаления
    const delBtn = document.createElement('button');
    delBtn.textContent = 'Удалить';

    // клик по кнопке удаляет задачу
    delBtn.addEventListener('click', function (event) {
        event.stopPropagation();
        li.remove();
        saveTasks();  // НОВОЕ: сохраняем после удаления
    });

    li.appendChild(delBtn);
    return li;  // возвращаем готовую задачу
}

// Вешаем обработчик клика на кнопку "Добавить"
addTaskBtn.addEventListener('click', function () {
    const taskText = taskInput.value.trim();

    if (taskText === '') {
        return;
    }

    const li = createTask(taskText, false);  // создаём задачу
    taskList.appendChild(li);                // вставляем в список

    taskInput.value = '';                    // очищаем поле
    saveTasks();                             // НОВОЕ: сохраняем после добавления
});

// НОВОЕ: при загрузке страницы восстанавливаем задачи из localStorage
const saved = localStorage.getItem('tasks');  // читаем строку
if (saved) {                                   // если там что-то есть
    JSON.parse(saved).forEach(function (task) { // превращаем строку обратно в массив
        const li = createTask(task.text, task.completed);
        taskList.appendChild(li);
    });
}
// НОВОЕ: находим кнопки фильтров
const filterAll = document.getElementById('filterAll');
const filterCompleted = document.getElementById('filterCompleted');
const filterUncompleted = document.getElementById('filterUncompleted');

// НОВОЕ: функция применения фильтра
function applyFilter(mode) {
    // перебираем все <li> в списке
    taskList.querySelectorAll('li').forEach(function (li) {
        const isCompleted = li.classList.contains('completed');  // выполнена ли

        if (mode === 'all') {
            li.style.display = 'flex';          // показываем все
        } else if (mode === 'completed') {
            li.style.display = isCompleted ? 'flex' : 'none';   // только выполненные
        } else if (mode === 'uncompleted') {
            li.style.display = isCompleted ? 'none' : 'flex';   // только невыполненные
        }
    });
}

// НОВОЕ: функция переключения активной кнопки
function setActive(btn) {
    // убираем класс active у всех кнопок фильтра
    [filterAll, filterCompleted, filterUncompleted].forEach(function (b) {
        b.classList.remove('active');
    });
    // добавляем active только нажатoй
    btn.classList.add('active');
}

// НОВОЕ: обработчики кликов на фильтры
filterAll.addEventListener('click', function () {
    applyFilter('all');
    setActive(filterAll);
});

filterCompleted.addEventListener('click', function () {
    applyFilter('completed');
    setActive(filterCompleted);
});

filterUncompleted.addEventListener('click', function () {
    applyFilter('uncompleted');
    setActive(filterUncompleted);
});