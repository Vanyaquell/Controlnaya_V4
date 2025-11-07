import { createElement } from '../framework/render.js';
import { Status, StatusLabel } from '../const.js';

function createAddHabitComponentTemplate() {
    const statusOptions = Status.map(status =>
        `<option value="${status}">${StatusLabel[status]}</option>`
    ).join('');

    return (
        `<div class="habit-form">
            <h2>Добавить Привычку</h2>
            <form>
                <div class="form-row">
                    <label for="habit-name">Название привычки:</label>
                    <input type="text" id="habit-name" placeholder="Например, Утренняя зарядка" required />
                </div>
                <div class="form-row">
                    <label for="habit-status">Статус привычки:</label>
                    <select id="habit-status" required>
                        <option value="">Выберите статус</option>
                        ${statusOptions}
                    </select>
                </div>
                <button type="submit">Добавить привычку</button>
            </form>
        </div>`
    );
}

export default class AddHabitComponent {
    getTemplate() {
        return createAddHabitComponentTemplate();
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
}