import { habits } from '../mock/habits.js';

export default class HabitModel {
    #habits = [];

    constructor() {
        this.#habits = [...habits];
    }

    getHabits() {
        return this.#habits;
    }

    getHabitsByStatus(status) {
        if (status === 'all') {
            return this.#habits;
        }
        return this.#habits.filter(habit => habit.status === status);
    }

    addHabit(habitData) {
        const newHabit = {
            id: Date.now().toString(),
            title: habitData.title,
            status: habitData.status
        };
        this.#habits.push(newHabit);
        return newHabit;
    }

    deleteHabit(habitId) {
        this.#habits = this.#habits.filter(habit => habit.id !== habitId);
    }

    updateHabit(habitId, habitData) {
        const habitIndex = this.#habits.findIndex(habit => habit.id === habitId);
        if (habitIndex !== -1) {
            this.#habits[habitIndex] = {
                ...this.#habits[habitIndex],
                ...habitData
            };
            return this.#habits[habitIndex];
        }
        return null;
    }

    toggleHabitStatus(habitId) {
        const habitIndex = this.#habits.findIndex(habit => habit.id === habitId);
        if (habitIndex !== -1) {
            this.#habits[habitIndex].status = this.#habits[habitIndex].status === 'active' ? 'completed' : 'active';
            return this.#habits[habitIndex];
        }
        return null;
    }

    getHabitById(habitId) {
        return this.#habits.find(habit => habit.id === habitId);
    }
}