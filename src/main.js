import HeaderComponent from './view/header-component.js';
import { render, RenderPosition } from './framework/render.js';
import AddHabitComponent from './view/add-habit-component.js';
import FilterComponent from './view/filter-component.js';
import HabitsPresenter from './presenter/habits-presenter.js';
import HabitModel from './model/habit-model.js';

const bodyContainer = document.querySelector('.board-app');
const container = document.querySelector('.container');
const habitModel = new HabitModel();

render(new HeaderComponent(), bodyContainer, RenderPosition.BEFOREBEGIN);
render(new AddHabitComponent(), container);
render(new FilterComponent(), container);

const habitsPresenter = new HabitsPresenter(container, habitModel);
habitsPresenter.init();