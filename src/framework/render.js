const RenderPosition = {
    BEFOREBEGIN: 'beforebegin',
    AFTERBEGIN: 'afterbegin',
    BEFOREEND: 'beforeend',
    AFTEREND: 'afterend',
};

function createElement(template) {
    const newElement = document.createElement('div');
    newElement.innerHTML = template;

    return newElement.firstElementChild;
}

function render(component, container, place = RenderPosition.BEFOREEND) {
    container.insertAdjacentElement(place, component.getElement());
}

function remove(component) {
    if (component === null) {
        return;
    }

    if (!component.getElement()) {
        return;
    }

    component.getElement().remove();
    component.removeElement();
}

export { RenderPosition, createElement, render, remove };