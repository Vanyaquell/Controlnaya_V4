import HabitListComponent from '../view/habit-list-component.js';
import HabitItemComponent from '../view/habit-item-component.js';
import EditHabitComponent from '../view/edit-habit-component.js';
import { render, remove } from '../framework/render.js';
import { Status, StatusLabel } from '../const.js';

export default class HabitsPresenter {
    #habits = [];
    #container = null;
    #habitModel = null;
    #currentFilter = 'all';

    #habitListComponent = null;
    #editHabitComponent = null;
    #editingHabitId = null;

    constructor(container, habitModel) {
        this.#container = container;
        this.#habitModel = habitModel;
    }

    init() {
        this.#habits = [...this.#habitModel.getHabits()];
        this.#renderHabitList();
        this.#setupEventHandlers();
    }

    #renderHabitList() {
        if (this.#habitListComponent) {
            remove(this.#habitListComponent);
        }

        this.#habitListComponent = new HabitListComponent();
        render(this.#habitListComponent, this.#container);

        this.#renderHabits();
    }

    #renderHabits() {
        const filteredHabits = this.#currentFilter === 'all'
            ? this.#habits
            : this.#habits.filter(habit => habit.status === this.#currentFilter);

        const habitsContainer = this.#habitListComponent.getHabitsContainer();
        this.#habitListComponent.clearHabits();

        filteredHabits.forEach(habit => {
            const habitItemComponent = new HabitItemComponent(habit);
            this.#setupHabitItemHandlers(habitItemComponent, habit.id);
            render(habitItemComponent, habitsContainer);
        });
    }

    #setupEventHandlers() {
        const addForm = document.querySelector('.habit-form form');
        if (addForm) {
            addForm.addEventListener('submit', this.#handleAddHabit.bind(this));
        }

        const filterSelect = document.querySelector('#status-filter');
        if (filterSelect) {
            filterSelect.addEventListener('change', this.#handleFilterChange.bind(this));
        }
    }

    #setupHabitItemHandlers(habitItemComponent, habitId) {
        habitItemComponent.setEditClickHandler(() => {
            this.#handleEditHabit(habitId);
        });

        habitItemComponent.setDeleteClickHandler(() => {
            this.#handleDeleteHabit(habitId);
        });
    }

    #handleAddHabit(evt) {
        evt.preventDefault();

        const form = evt.target;
        const titleInput = form.querySelector('#habit-name');
        const statusSelect = form.querySelector('#habit-status');

        const habitData = {
            title: titleInput.value,
            status: statusSelect.value
        };

        if (habitData.title && habitData.status) {
            const newHabit = this.#habitModel.addHabit(habitData);
            this.#habits.push(newHabit);
            this.#refreshHabitList();
            form.reset();
        }
    }

    #handleEditHabit(habitId) {
        const habit = this.#habitModel.getHabitById(habitId);
        if (habit) {
            this.#editingHabitId = habitId;
            this.#editHabitComponent = new EditHabitComponent(habit);
            render(this.#editHabitComponent, this.#container);

            this.#editHabitComponent.setSaveHandler((evt) => {
                this.#handleSaveEdit(evt);
            });
            this.#editHabitComponent.setCancelHandler(() => {
                this.#handleCancelEdit();
            });
        }
    }

    #handleSaveEdit(evt) {
        evt.preventDefault();

        const habitData = this.#editHabitComponent.getFormData();

        if (habitData.title && habitData.status) {
            const updatedHabit = this.#habitModel.updateHabit(this.#editingHabitId, habitData);
            if (updatedHabit) {
                const habitIndex = this.#habits.findIndex(habit => habit.id === this.#editingHabitId);
                if (habitIndex !== -1) {
                    this.#habits[habitIndex] = updatedHabit;
                }
                this.#refreshHabitList();
            }
            this.#closeEditModal();
        }
    }

    #handleCancelEdit() {
        this.#closeEditModal();
    }

    #closeEditModal() {
        if (this.#editHabitComponent) {
            remove(this.#editHabitComponent);
            this.#editHabitComponent = null;
            this.#editingHabitId = null;
        }
    }

    #handleDeleteHabit(habitId) {
        this.#habitModel.deleteHabit(habitId);
        this.#habits = this.#habitModel.getHabits();
        this.#refreshHabitList();
    }

    #handleFilterChange(evt) {
        this.#currentFilter = evt.target.value;
        this.#refreshHabitList();
    }

    #refreshHabitList() {
        this.#renderHabits();
        this.#closeEditModal();
    }
}