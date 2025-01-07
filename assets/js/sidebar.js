const menuItems = document.querySelectorAll('.sidebar__item');

menuItems.forEach(item => {
    item.addEventListener('click', () => {
        menuItems.forEach(element => element.classList.remove('sidebar__item--active'));
        item.classList.add('sidebar__item--active');
    });
});