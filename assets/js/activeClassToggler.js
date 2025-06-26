// Function for switching the active element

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

// FOR CHIPS
activeClassToggler('.chip', 'chip--active');

// SEGMENT CONTROLL
activeClassToggler('.segmentControl-element', 'segmentControl-element--active'); 

