const classNameActive = 'chip--active';
const className = '.chip';

const chipItems = document.querySelectorAll(className);

chipItems.forEach(item => {
    item.addEventListener('click', () => {
        chipItems.forEach(element => element.classList.remove(classNameActive));

        item.classList.add(classNameActive);
    });
});