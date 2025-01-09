function activeClassToggler(itemsSelector, activeClass){
    const items = document.querySelectorAll(itemsSelector);
    
    items.forEach(item => {
        item.addEventListener('click', () => {
            items.forEach(element => element.classList.remove(activeClass));
            item.classList.add(activeClass);
        });
    });
};

// FOR SIDEBAR
activeClassToggler('.sidebar__item', 'sidebar__item--active');

// fFOR CHIPS
activeClassToggler('.chip', 'chip--active');