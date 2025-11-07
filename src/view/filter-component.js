import { createElement } from '../framework/render.js';
import { Status, StatusLabel } from '../const.js';

function createFilterComponentTemplate() {
    const statusOptions = Status.map(status =>
        `<option value="${status}">${StatusLabel[status]}</option>`
    ).join('');

    return (
        `<div class="habit-filter">
            <h2>Фильтры</h2>
            <div class="form-row">
                <label for="status-filter">Фильтр по статусу:</label>
                <select id="status-filter">
                    <option value="all">Все</option>
                    ${statusOptions}
                </select>
            </div>
        </div>`
    );
}

export default class FilterComponent {
    getTemplate() {
        return createFilterComponentTemplate();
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