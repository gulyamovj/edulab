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


// MODAL

const modal = document.getElementById("myModal");
const openButtons = document.querySelectorAll(".open-modal");
const closeSpan = document.querySelector(".close");

// Открытие модалки при клике на любую из кнопок
openButtons.forEach(btn => {
  btn.addEventListener("click", () => {
    modal.style.display = "block";
  });
});

// Закрытие по крестику
closeSpan.addEventListener("click", () => {
  modal.style.display = "none";
});

// Закрытие по клику вне модального окна
window.addEventListener("click", event => {
  if (event.target === modal) {
    modal.style.display = "none";
  }
});


// ОБРАБОТЧИК
const form = document.getElementById('contactForm');
const submitBtn = document.getElementById('submitBtn');

form.addEventListener('submit', function(e) {
  e.preventDefault();

  const name = form['user_name'].value.trim();
  const phone = form['user_contact'].value.trim();

  if (!name || !phone) {
    alert('❗ Пожалуйста, заполните все поля.');
    return;
  }

  submitBtn.disabled = true;
  submitBtn.textContent = 'Отправка...';

  const formData = new FormData(form);

  fetch('send.php', {
    method: 'POST',
    body: formData
  })
  .then(response => response.text())
  .then(result => {
    alert('✅ Заявка отправлена!');
    form.reset();
    // modal.style.display = "none"; // если хочешь закрыть модалку
  })
  .catch(error => {
    alert('❌ Ошибка при отправке');
    console.error(error);
  })
  .finally(() => {
    submitBtn.disabled = false;
    submitBtn.textContent = 'Отправить';
  });
});
