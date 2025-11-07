import { createElement } from '../framework/render.js';

function createHabitListTemplate() {
    return (`
        <div class="habit-list">
            <h2>Список Привычек</h2>
            <div id="habits-container"></div>
        </div>`
    );
}

export default class HabitListComponent {
    getTemplate() {
        return createHabitListTemplate();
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

    getHabitsContainer() {
        return this.getElement().querySelector('#habits-container');
    }

    clearHabits() {
        const container = this.getHabitsContainer();
        if (container) {
            container.innerHTML = '';
        }
    }
}