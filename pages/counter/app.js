const items = document.querySelectorAll(".countdown-item > h4");
const countDownElement = document.querySelector('.countdown');
// Назначаем дату отсчета
let countdownDate = new Date(2025, 0, 4, 20, 18, 0).getTime();



function getCountdowsTime(){
    // Получить текущее время
    const now = new Date().getTime();

    // Найти время
    const distance = countdownDate - now;

    // 1c = 1000ms;
    // 1m 60s;
    // 60m = 1h;
    // 1d = 24h;

    // Создаем переменные в милискундах
    const oneDay = 24 * 60 * 60 * 1000;
    const oneHour = 60 * 60 * 1000;
    const oneMinut = 60 * 1000;

    // Подсчет для дней, часов, минут, секунд
    let days = Math.floor(distance / oneDay);
    let hours = Math.floor((distance % oneDay) / oneHour);
    let minutes = Math.floor((distance % oneHour) / oneMinut);
    let seconds = Math.floor((distance % oneMinut) / 1000);

    // Создаем массив с переменнными
    const values = [days, hours, minutes, seconds];

    // Добавляем значения переменных на страницу
    items.forEach(function(item, index){
        item.textContent = values[index];
    })

    if (distance < 0){
        clearInterval(countDown);
        countDownElement.innerHTML = "<h4 class='expired'>Время вышло</h4>";
    }
};

//Обновление счетчика
let countDown = setInterval(getCountdowsTime, 1000);

// Инициализация текущего времени
getCountdowsTime();
