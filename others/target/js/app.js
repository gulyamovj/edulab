// Получаем все элементы аккордеона
const accordionElements = document.querySelectorAll('.accordion__element');

accordionElements.forEach(element => {
    const top = element.querySelector('.top');
    const icon = element.querySelector('.icon-typo');
    const bottom = element.querySelector('.bottom');
    
    // Обработчик клика на заголовок
    element.addEventListener('click', () => {
        // Переключаем активное состояние для каждой секции
        if (element.classList.contains('accordion__element--open')) {
            element.classList.remove('accordion__element--open');
            icon.textContent = '[ + ]'; // меняем иконку на плюс
            bottom.style.display = 'none'; // скрываем контент
        } else {
            element.classList.add('accordion__element--open');
            icon.textContent = '[ X ]'; // меняем иконку на крестик
            bottom.style.display = 'flex'; // показываем контент
        }
    });
});
