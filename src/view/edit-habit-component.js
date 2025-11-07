import { createElement } from '../framework/render.js';
import { Status, StatusLabel } from '../const.js';

function createEditHabitTemplate(habit) {
    const statusOptions = Status.map(status =>
        `<option value="${status}" ${habit.status === status ? 'selected' : ''}>${StatusLabel[status]}</option>`
    ).join('');

    return (
        `<div class="edit-modal-overlay">
            <div class="edit-modal">
                <h2>Редактировать привычку</h2>
                <form class="edit-form">
                    <div class="form-row">
                        <label for="edit-habit-title">Название привычки:</label>
                        <input type="text" id="edit-habit-title" value="${habit.title}" placeholder="Название привычки" required />
                    </div>
                    <div class="form-row">
                        <label for="edit-habit-status">Статус привычки:</label>
                        <select id="edit-habit-status" required>
                            <option value="">Выберите статус</option>
                            ${statusOptions}
                        </select>
                    </div>
                    <div class="edit-actions">
                        <button type="submit" class="save-btn">Сохранить</button>
                        <button type="button" class="cancel-btn">Отмена</button>
                    </div>
                </form>
            </div>
        </div>`
    );
}

export default class EditHabitComponent {
    constructor(habit) {
        this.habit = habit;
    }

    getTemplate() {
        return createEditHabitTemplate(this.habit);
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

    setSaveHandler(callback) {
        this.getElement().querySelector('.edit-form').addEventListener('submit', callback);
    }

    setCancelHandler(callback) {
        this.getElement().querySelector('.cancel-btn').addEventListener('click', callback);
        this.getElement().querySelector('.edit-modal-overlay').addEventListener('click', (evt) => {
            if (evt.target.classList.contains('edit-modal-overlay')) {
                callback();
            }
        });
    }

    getFormData() {
        const form = this.getElement().querySelector('.edit-form');
        return {
            title: form.querySelector('#edit-habit-title').value,
            status: form.querySelector('#edit-habit-status').value
        };
    }
}