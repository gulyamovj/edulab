const menuItems = document.querySelectorAll('.sidebar__item');
const menuItemActiveClass = 'sidebar__item--active';

menuItems.forEach(item => {
    item.addEventListener('click', () => {
        menuItems.forEach(element => element.classList.remove(menuItemActiveClass));
        
        item.classList.add(menuItemActiveClass);
    });
});