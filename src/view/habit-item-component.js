import { createElement } from '../framework/render.js';
import { StatusLabel, StatusClass } from '../const.js';

function createHabitItemTemplate(habit) {
    return (
        `<div id="${habit.id}" class="habit-item">
            <div class="title">${habit.title}</div>
            <div class="status ${StatusClass[habit.status]}">${StatusLabel[habit.status]}</div>
            <div class="habit-actions">
                <button type="button" class="edit-btn">Редактировать</button>
                <button type="button" class="delete-btn">Удалить</button>
            </div>
        </div>`
    );
}

export default class HabitItemComponent {
    constructor(habit) {
        this.habit = habit;
    }

    getTemplate() {
        return createHabitItemTemplate(this.habit);
    }

    getElement() {
        if (!this.element) {
            this.element = createElement(this.getTemplate());
        }
        return this.element;
    }

    removeElement() {
        this.element = null;
    }

    setEditClickHandler(callback) {
        this.getElement().querySelector('.edit-btn').addEventListener('click', callback);
    }

    setDeleteClickHandler(callback) {
        this.getElement().querySelector('.delete-btn').addEventListener('click', callback);
    }
}