"""Генератор страниц блога Edulab: blog.html и blog/<slug>.html.

Шапка и подвал собираются из одного шаблона, тексты статей — HTML-фрагменты ниже.
Запуск: python3 -I build_blog.py /путь/к/edulab/site
"""
import html
import json
import sys
from pathlib import Path

SITE = Path(sys.argv[1]) if len(sys.argv) > 1 else Path(".")
DATE_ISO = "2026-11-25"      # TODO: заменить на реальную дату публикации
DATE_HUMAN = "25 ноября 2026"
VERSION = "20261125-2"       # версия CSS/JS: меняется при обновлении стилей и скриптов, чтобы браузер не брал старые файлы из кэша

CATS = {
    "corp": "Корпоративное обучение",
    "lms": "LMS и платформы",
    "onboarding": "Адаптация",
    "formats": "Форматы обучения",
}

ARROW = '<svg width="16" height="16" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 10h12M11 5l5 5-5 5"/></svg>'


def esc(text):
    return html.escape(text, quote=True)


def head(prefix, title, description, og_type="website", extra=""):
    return f"""<!doctype html>
<html lang="ru">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>{esc(title)}</title>
  <meta name="description" content="{esc(description)}">

  <meta property="og:type" content="{og_type}">
  <meta property="og:locale" content="ru_RU">
  <meta property="og:site_name" content="Edulab">
  <meta property="og:title" content="{esc(title)}">
  <meta property="og:description" content="{esc(description)}">
  <!-- TODO: когда появится домен, добавить canonical, hreflang (ru / uz) и og:image с полными адресами -->

  <link rel="icon" href="{prefix}assets/img/favicon.svg" type="image/svg+xml">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="{prefix}assets/css/styles.css?v={VERSION}">
{extra}</head>
<body>
  <a class="skip-link" href="#main">Перейти к содержанию</a>
"""


def lang_switch(prefix, uz_path):
    return f"""<div class="lang-switch" aria-label="Язык сайта">
          <a href="#" aria-current="true" lang="ru">RU</a>
          <a href="{prefix}uz/{uz_path}" lang="uz">UZ</a>
        </div>"""


def header(prefix, uz_path):
    nav = f"""<a href="{prefix}index.html#features">Возможности</a>
        <a href="{prefix}index.html#start">Как начать</a>
        <a href="{prefix}index.html#pricing">Тарифы</a>
        <a href="{prefix}index.html#faq">FAQ</a>
        <a href="{prefix}blog.html" aria-current="page">Блог</a>"""
    return f"""
  <!-- ================= Шапка ================= -->
  <header class="header">
    <div class="container header__inner">
      <a class="header__logo" href="{prefix}index.html" aria-label="Edulab — на главную">
        <img src="{prefix}assets/img/logo.svg" alt="Edulab Corp" width="98" height="28">
      </a>

      <nav class="header__nav" aria-label="Основное меню">
        {nav}
      </nav>

      <div class="header__actions">
        {lang_switch(prefix, uz_path)}
        <a class="btn btn--ghost btn--sm" href="#login" data-link="login">Войти</a>
        <a class="btn btn--primary btn--sm" href="#signup" data-link="signup">Начать бесплатно</a>
      </div>

      <button class="header__burger" type="button" aria-expanded="false" aria-controls="mobile-menu" aria-label="Открыть меню">
        <span></span>
      </button>
    </div>
  </header>

  <div class="mobile-menu" id="mobile-menu" hidden>
    <nav class="mobile-menu__nav" aria-label="Мобильное меню">
      {nav}
    </nav>
    <div class="mobile-menu__actions">
      <a class="btn btn--primary" href="#signup" data-link="signup">Начать бесплатно</a>
      <a class="btn btn--secondary" href="#login" data-link="login">Войти</a>
      {lang_switch(prefix, uz_path)}
    </div>
  </div>
"""


def footer(prefix, uz_path):
    return f"""
  <!-- ================= Подвал ================= -->
  <footer class="footer">
    <div class="container">
      <div class="footer__top">
        <div class="footer__brand">
          <img src="{prefix}assets/img/logo.svg" alt="Edulab Corp" width="98" height="28">
          <p>Корпоративная LMS-платформа для обучения сотрудников. Ташкент, Узбекистан.</p>
        </div>

        <div class="footer__cols">
          <div class="footer__col">
            <h3>Продукт</h3>
            <ul>
              <li><a href="{prefix}index.html#features">Возможности</a></li>
              <li><a href="{prefix}index.html#start">Как начать</a></li>
              <li><a href="{prefix}index.html#pricing">Тарифы</a></li>
              <li><a href="{prefix}index.html#faq">Частые вопросы</a></li>
            </ul>
          </div>
          <div class="footer__col">
            <h3>Ресурсы</h3>
            <ul>
              <li><a href="{prefix}blog.html">Блог</a></li>
              <li><a href="#signup" data-link="signup">Регистрация</a></li>
              <li><a href="#login" data-link="login">Вход</a></li>
            </ul>
          </div>
          <div class="footer__col">
            <h3>Контакты</h3>
            <ul>
              <li><a href="tel:+998909727214">+998 (90) 972 72 14</a></li>
              <li>Отдел продаж</li>
              <li>Ташкент, Узбекистан</li>
            </ul>
          </div>
        </div>
      </div>

      <div class="footer__bottom">
        <p>© <span data-year>2026</span> Edulab</p>
        <div class="footer__legal">
          <a href="#privacy">Политика конфиденциальности</a>
          <a href="#terms">Условия использования</a>
        </div>
        {lang_switch(prefix, uz_path)}
      </div>
    </div>
  </footer>

  <script src="{prefix}assets/js/main.js?v={VERSION}" defer></script>
</body>
</html>
"""


# --------------------------------------------------------------------------
# Статьи
# --------------------------------------------------------------------------
ARTICLES = [
    {
        "slug": "lms-dlya-biznesa-v-uzbekistane",
        "cat": "lms",
        "minutes": 4,
        "seo_title": "LMS для бизнеса в Узбекистане: зачем она компании | Edulab",
        "description": "Что такое LMS простыми словами, каким компаниям в Ташкенте она нужна и как понять, что пора уходить от Telegram-чатов и Google Forms к платформе.",
        "h1": "LMS для бизнеса в Узбекистане: что это и когда она нужна вашей компании",
        "card_title": "LMS для бизнеса в Узбекистане: что это и когда она нужна",
        "lead": "Инструкции в Telegram, тесты в Google Forms, отчёт «сейчас соберу». Разбираемся, когда компании пора на LMS.",
        "cover": ("screen-learner-hero.jpg", "", "Главная страница сотрудника в LMS Edulab"),
        "cta": "Попробуйте на своей команде: 7 дней полного доступа с первой минуты.",
        "related": ["kak-vybrat-platformu-dlya-kursov", "kak-zapustit-korporativnoe-obuchenie", "onboarding-novyh-sotrudnikov"],
        "body": """
<p>Знакомая картина? Инструкции лежат в Telegram-чате, тесты в Google Forms, обучающее видео у кого-то на ноутбуке. А на вопрос «кто прошёл обучение?» HR отвечает: «Сейчас соберу таблицу». Так обучают сотрудников многие компании в Ташкенте. Пока в команде 15 человек, это работает. На 50 начинается хаос.</p>

<h2>Что такое LMS простыми словами</h2>
<p>LMS (Learning Management System, система управления обучением) — это платформа, где живёт всё обучение компании: курсы, тесты, сотрудники и их прогресс. Одно место вместо пяти чатов и десяти таблиц.</p>
<p>Что умеет LMS:</p>
<ul>
  <li>хранить курсы: видео, тексты, файлы, тесты;</li>
  <li>назначать обучение: всей компании, отделу или конкретному сотруднику;</li>
  <li>показывать, кто что прошёл и где застрял;</li>
  <li>выдавать сертификаты по итогам.</li>
</ul>

<h2>5 признаков, что вашей компании пора на LMS</h2>
<ol>
  <li>Каждого новичка учат заново, и каждый наставник рассказывает по-своему.</li>
  <li>Чтобы узнать, кто прошёл обязательный инструктаж, приходится обзванивать руководителей.</li>
  <li>Важные регламенты теряются в переписке.</li>
  <li>У компании несколько филиалов в Ташкенте или в регионах, и стандарты в них расходятся.</li>
  <li>Лучшие сотрудники тратят часы, объясняя одно и то же.</li>
</ol>
<p>Узнали хотя бы два пункта? Пора присмотреться к LMS.</p>

<h2>Почему раньше LMS была «не для всех»</h2>
<p>Ещё недавно внедрение системы обучения в Узбекистане выглядело как IT-проект: купить сервер, нанять разработчиков, месяцами всё настраивать. Поэтому LMS заводили в основном банки и крупные холдинги.</p>
<p>Сейчас всё проще. Облачная платформа работает на серверах сервиса: вы регистрируетесь, добавляете сотрудников и запускаете курс в тот же день. Обновления и техническая поддержка — забота сервиса, а не ваша.</p>

<h2>На что смотреть компании в Узбекистане</h2>
<ul>
  <li><strong>Язык.</strong> Интерфейс на узбекском и русском обязателен, английский — плюс.</li>
  <li><strong>Телефон.</strong> Многие сотрудники не сидят за компьютером, им нужно приложение.</li>
  <li><strong>Цена.</strong> Видна ли она сразу или только после звонка менеджера.</li>
  <li><strong>Пробный период.</strong> Можно ли попробовать самому, без заявки.</li>
</ul>
<p>Подробнее в статье <a href="kak-vybrat-platformu-dlya-kursov.html">«Как выбрать платформу для курсов: 7 вопросов перед оплатой»</a>.</p>

<h2>Как это устроено в Edulab</h2>
<p>Edulab — корпоративная LMS, которую компания запускает сама: номер телефона, код из SMS, одна форма о компании, и рабочее пространство готово. Интерфейс на узбекском, русском и английском, у сотрудников есть мобильное приложение.</p>
""",
    },
    {
        "slug": "short-courses-dlya-sotrudnikov",
        "cat": "formats",
        "minutes": 4,
        "seo_title": "Short courses: почему короткие курсы работают | Edulab",
        "description": "Шорт курсы (short courses) сотрудники проходят до конца. Как устроены короткие курсы, кому они подходят и как собрать первый за вечер.",
        "h1": "Short courses: почему короткие курсы сотрудники проходят до конца",
        "card_title": "Short courses: почему короткие курсы проходят до конца",
        "lead": "Часовой курс откладывают «на потом», урок на 7 минут проходят за 7 минут. Разбираем формат short courses.",
        "cover": ("app-main.jpg", "cover--phone", "Курсы и статистика в мобильном приложении Edulab"),
        "cta": "Соберите свой первый курс: 7 дней бесплатно.",
        "related": ["obuchenie-sotrudnikov-bez-interneta", "onboarding-novyh-sotrudnikov", "kak-zapustit-korporativnoe-obuchenie"],
        "body": """
<p>Попросите кассира пройти часовой курс по новым стандартам сервиса. Скорее всего, он откроет его в обед, посмотрит десять минут, отвлечётся на покупателя и больше не вернётся. А урок на 7 минут он закончит через 7 минут. В этом вся идея short courses.</p>

<h2>Что такое шорт курсы</h2>
<p>Short courses, или шорт курсы, — это короткие курсы из маленьких уроков. Один урок — одна тема: как оформить возврат, как ответить на возражение «дорого», как открыть смену. Урок занимает 5–10 минут и заканчивается парой вопросов.</p>
<p>Близкий термин — микрообучение (microlearning).</p>

<h2>Почему это работает</h2>
<ul>
  <li><strong>Помещается в рабочий день.</strong> Не нужно выделять час, хватает паузы между задачами.</li>
  <li><strong>Легче запомнить.</strong> Одна мысль за раз усваивается лучше, чем лекция на 40 слайдов.</li>
  <li><strong>Видно прогресс.</strong> «Пройдено 4 из 6 уроков» мотивирует закончить начатое.</li>
  <li><strong>Проще обновлять.</strong> Изменились правила — переписали один урок, а не весь курс.</li>
</ul>
<p>Ещё в XIX веке немецкий психолог Герман Эббингауз показал: без повторения новое быстро забывается. Короткие уроки с вопросами после них — простой способ чаще возвращаться к материалу.</p>

<h2>Кому подходят короткие курсы</h2>
<p>Тем, кто не сидит за компьютером: продавцам и кассирам сетей, операторам колл-центров, курьерам, сотрудникам складов, фармацевтам. В Ташкенте и по всему Узбекистану таких команд тысячи, и длинный курс для них часто так и остаётся непройденным. Об обучении с телефона — в статье <a href="obuchenie-sotrudnikov-bez-interneta.html">«Как обучать сотрудников, у которых нет компьютера»</a>.</p>

<h2>Как собрать первый короткий курс за вечер</h2>
<ol>
  <li>Возьмите один регламент, который сотрудники нарушают чаще всего.</li>
  <li>Разбейте его на 4–6 тем: каждая станет уроком.</li>
  <li>Для каждого урока — короткое видео с телефона или полстраницы текста.</li>
  <li>Добавьте 2–3 вопроса после урока.</li>
  <li>Назначьте курс отделу и через неделю посмотрите, кто его прошёл.</li>
</ol>

<h2>А если нужен длинный курс?</h2>
<p>Короткий формат — не правило, а инструмент. Программа для руководителей или большой продуктовый курс может длиться несколько часов. Главное — делить его на уроки, которые проходятся за один подход.</p>
<p>В Edulab курс собирается из глав и уроков любой длины: видео, текст, файлы, тесты. Короткие курсы — для линейного персонала, длинные — для тех, кому они нужны.</p>
""",
    },
    {
        "slug": "kak-zapustit-korporativnoe-obuchenie",
        "cat": "corp",
        "minutes": 5,
        "featured": True,
        "seo_title": "Как запустить корпоративное обучение за 1 день | Edulab",
        "description": "Пошаговый план для компании в Ташкенте: от регистрации на платформе до первого курса, который сотрудники проходят с телефона. Без IT-отдела и внедрения.",
        "h1": "Как запустить корпоративное обучение за один день: план для компании в Ташкенте",
        "card_title": "Как запустить корпоративное обучение за один день: план для компании в Ташкенте",
        "lead": "Методисты, бюджет и полгода внедрения не нужны. План по часам: от регистрации до первого курса.",
        "cover": ("screen-workspace.png", "cover--card", "Форма создания рабочего пространства в Edulab"),
        "cta": "Запустите первый курс уже сегодня.",
        "related": ["onboarding-novyh-sotrudnikov", "lms-dlya-biznesa-v-uzbekistane", "short-courses-dlya-sotrudnikov"],
        "body": """
<p>«Давайте наладим обучение» — фраза, после которой проект часто откладывают на полгода. Кажется, что для корпоративного обучения нужны методисты, бюджет, IT-отдел и долгое внедрение. На деле первый работающий курс можно запустить за один рабочий день. Вот план по часам.</p>

<h2>9:00. Выберите одну задачу</h2>
<p>Не «обучение вообще», а одну конкретную боль:</p>
<ul>
  <li>новички слишком долго выходят на нормальную работу;</li>
  <li>сотрудники путают правила возврата;</li>
  <li>в филиалах по-разному встречают клиентов.</li>
</ul>
<p>Одна задача — один первый курс.</p>

<h2>10:00. Найдите автора внутри компании</h2>
<p>Лучший автор курса уже работает у вас: старший продавец, руководитель смены, опытный оператор. Он знает, где ошибаются новички, и говорит на понятном им языке. Чтобы записать на телефон «как правильно открыть смену», внешний методист не нужен.</p>

<h2>11:00. Зарегистрируйте компанию на платформе</h2>
<p>Выберите платформу для курсов, где можно начать без заявки и звонков. В Edulab это номер телефона, код из SMS и одна форма о компании. Отделы можно добавить сразу или позже.</p>

<h2>12:00. Добавьте людей</h2>
<p>Сотрудники, автор курса с ролью инструктора, администратор. Каждый видит своё: сотрудник — свои курсы, инструктор — своих учеников, администратор — всю компанию.</p>

<h2>14:00. Соберите первый курс</h2>
<p>4–6 коротких уроков из видео, текста и файлов, тест в конце. Не гонитесь за идеалом: первую версию вы улучшите по вопросам сотрудников. Перед публикацией Edulab покажет, что в курсе ещё не заполнено.</p>

<h2>16:00. Назначьте курс</h2>
<p>Курс можно назначить всей компании, отделу или конкретным сотрудникам. Полезный приём: курс, назначенный всей компании, автоматически получат и все, кто придёт позже. Подробнее — в статье <a href="onboarding-novyh-sotrudnikov.html">об адаптации новичков</a>.</p>

<h2>17:00. Объявите</h2>
<p>Короткий анонс от руководителя: зачем этот курс и до какого числа его пройти. В Edulab анонс можно адресовать всей компании или конкретному отделу.</p>

<h2>Через неделю</h2>
<p>Посмотрите прогресс: кто прошёл, кто застрял, на каких вопросах теста чаще ошибаются. Это и есть план второго курса.</p>
<p>Корпоративное обучение начинается не с бюджета, а с одного курса. Edulab открывает 7 дней полного доступа сразу после регистрации — как раз чтобы пройти этот план на своей команде.</p>
""",
    },
    {
        "slug": "kak-vybrat-platformu-dlya-kursov",
        "cat": "lms",
        "minutes": 5,
        "seo_title": "Как выбрать платформу для курсов: 7 вопросов | Edulab",
        "description": "Выбираете LMS для компании в Узбекистане? 7 вопросов до оплаты: язык, телефон, офлайн, данные, цена, пробный период и кто будет создавать курсы.",
        "h1": "Как выбрать платформу для курсов: 7 вопросов перед оплатой",
        "card_title": "Как выбрать платформу для курсов: 7 вопросов перед оплатой",
        "lead": "На сайтах все LMS одинаковые. Разница видна после покупки. 7 вопросов, которые стоит задать заранее.",
        "cover": ("screen-org-settings.jpg", "", "Настройки организации в Edulab"),
        "cta": "Проверьте Edulab по этому списку сами.",
        "related": ["lms-dlya-biznesa-v-uzbekistane", "obuchenie-sotrudnikov-bez-interneta", "kak-zapustit-korporativnoe-obuchenie"],
        "body": """
<p>На сайтах все LMS похожи: «удобно», «современно», «аналитика». Разница видна, когда платформа уже куплена. Чтобы не узнать о ней слишком поздно, задайте эти 7 вопросов до оплаты.</p>

<h2>1. Можно ли попробовать самому, без менеджера?</h2>
<p>Многие платформы показывают продукт только на демо по видеосвязи. Это красивая презентация, а не ваш сценарий. Лучший тест — зарегистрироваться, создать курс и дать его пройти двум-трём сотрудникам.</p>

<h2>2. На каком языке будут учиться сотрудники?</h2>
<p>Для Узбекистана это ключевой вопрос. Проверьте, что на узбекский переведён весь интерфейс, а не только главная страница.</p>

<h2>3. Удобно ли учиться с телефона?</h2>
<p>Если у вас продавцы, курьеры или склад, компьютер у них есть не всегда. Нужно приложение, а не сайт, который «тоже открывается на телефоне».</p>

<h2>4. А без интернета?</h2>
<p>Склад, выезд, регион со слабой связью. Узнайте, можно ли скачать уроки заранее.</p>

<!-- TODO: пока не определено, где хранятся данные Edulab, этот пункт привлекает внимание к слабому месту.
     Если хранение в Узбекистане не подтвердится, раздел лучше убрать или переписать в общем виде. -->
<h2>5. Где хранятся данные сотрудников?</h2>
<p>Закон Узбекистана «О персональных данных» требует хранить персональные данные граждан на серверах в стране. Для банков, страховых и крупных компаний это может стать стоп-фактором.</p>

<h2>6. Сколько вы заплатите на самом деле?</h2>
<p>Хорошо, когда цена указана на сайте, а не «после расчёта менеджером». Посчитайте итог за месяц для своей команды, а не только цену за человека, и уточните, что будет, если сотрудников станет больше.</p>

<h2>7. Кто будет создавать курсы?</h2>
<p>Если курс может собрать только методист, обучение встанет. Проверьте, сможет ли ваш опытный сотрудник за вечер сделать курс из видео, текста и теста.</p>

<h2>Шпаргалка</h2>
<div class="table-wrap">
  <table>
    <thead>
      <tr><th>Вопрос</th><th>Хороший ответ</th><th>Тревожный сигнал</th></tr>
    </thead>
    <tbody>
      <tr><td>Попробовать самому</td><td>Регистрация и доступ сразу</td><td>«Оставьте заявку, мы перезвоним»</td></tr>
      <tr><td>Язык</td><td>Весь интерфейс на узбекском</td><td>Перевод только на главной</td></tr>
      <tr><td>Телефон</td><td>Отдельное приложение</td><td>«Сайт адаптирован под мобильные»</td></tr>
      <tr><td>Офлайн</td><td>Можно скачать уроки</td><td>Только онлайн</td></tr>
      <tr><td>Цена</td><td>На сайте, с итогом за месяц</td><td>«Рассчитаем индивидуально»</td></tr>
      <tr><td>Курсы</td><td>Создаёт любой сотрудник</td><td>Нужен методист или подрядчик</td></tr>
    </tbody>
  </table>
</div>

<h2>Как на эти вопросы отвечает Edulab</h2>
<ul>
  <li><strong>Попробовать самому:</strong> да, 7 дней полного доступа сразу после регистрации.</li>
  <li><strong>Языки:</strong> узбекский, русский и английский.</li>
  <li><strong>Телефон и офлайн:</strong> приложение для сотрудников, видео можно скачать заранее.</li>
  <li><strong>Цена:</strong> на сайте, за сотрудника и за весь пакет. <a href="../index.html#pricing">Смотреть тарифы</a></li>
  <li><strong>Курсы:</strong> их создают ваши инструкторы из видео, текста, файлов и тестов.</li>
</ul>
""",
    },
    {
        "slug": "onboarding-novyh-sotrudnikov",
        "cat": "onboarding",
        "minutes": 4,
        "seo_title": "Адаптация новых сотрудников без хаоса | Edulab",
        "description": "Как перестать обучать каждого новичка заново: программа адаптации из коротких уроков, которую сотрудник получает в первый день. План для компаний в Ташкенте.",
        "h1": "Онбординг: как перестать учить каждого новичка заново",
        "card_title": "Онбординг: как перестать учить каждого новичка заново",
        "lead": "Трое новичков в понедельник, ещё двое через две недели, и каждому рассказывают одно и то же. Как это исправить.",
        "cover": ("screen-course-audience.jpg", "", "Настройки курса: тип записи, обязательное обучение и выбор сотрудников, которые получат курс"),
        "cta": "Соберите программу адаптации за вечер.",
        "related": ["kak-zapustit-korporativnoe-obuchenie", "short-courses-dlya-sotrudnikov", "lms-dlya-biznesa-v-uzbekistane"],
        "body": """
<p>Понедельник, 9:00. В офис в Ташкенте приходят трое новых сотрудников. Руководитель отдела отменяет встречи и до обеда рассказывает одно и то же: где регламенты, как работает CRM, к кому идти с вопросами. Через две недели придут ещё двое, и всё повторится.</p>

<h2>Почему адаптация «вживую» не масштабируется</h2>
<ul>
  <li>Каждый наставник рассказывает по-своему, и стандарты размываются.</li>
  <li>Опытные сотрудники теряют часы на повторы.</li>
  <li>Новичок стесняется переспросить и ошибается уже на клиентах.</li>
  <li>Никто не знает, что именно новичку уже объяснили.</li>
</ul>

<h2>Что можно перенести в курс</h2>
<p>Всё, что вы одинаково рассказываете каждому новичку:</p>
<ul>
  <li>о компании, её ценностях и структуре;</li>
  <li>продукты и услуги;</li>
  <li>регламенты и стандарты: возвраты, скидки, общение с клиентами;</li>
  <li>инструкции по рабочим системам;</li>
  <li>охрана труда и обязательные правила.</li>
</ul>
<p>Наставнику остаётся главное: практика, ответы на вопросы и поддержка.</p>

<h2>Как собрать программу адаптации</h2>
<ol>
  <li>Разбейте первую неделю на темы, по одной на день.</li>
  <li>Каждая тема — 3–5 коротких уроков и тест.</li>
  <li>Пометьте курс как обязательный.</li>
  <li>Назначьте его всей компании или нужному отделу.</li>
  <li>Дайте новичку возможность задать вопрос наставнику прямо из урока.</li>
</ol>
<p>Как собирать короткие уроки — в статье <a href="short-courses-dlya-sotrudnikov.html">про short courses</a>.</p>

<h2>Главный трюк: курс, который назначается сам</h2>
<p>Если в Edulab назначить курс на всю компанию, его автоматически получат все будущие сотрудники. Новичок приходит, входит в приложение по номеру телефона, а программа адаптации уже ждёт его на главной. Без писем от HR и напоминаний руководителя.</p>

<h2>Как понять, что адаптация работает</h2>
<ul>
  <li>Сколько новичков прошли курс за первую неделю.</li>
  <li>На каких вопросах теста чаще ошибаются: это темы для живого разговора.</li>
  <li>Сколько вопросов новички задают наставнику. Если их стало меньше, курс понятен.</li>
</ul>
""",
    },
    {
        "slug": "obuchenie-sotrudnikov-bez-interneta",
        "cat": "formats",
        "minutes": 3,
        "seo_title": "Обучение курьеров и склада без интернета | Edulab",
        "description": "Как обучать сотрудников без компьютера: курьеров, склад, выездные команды в Ташкенте и регионах Узбекистана. Уроки с телефона, даже без интернета.",
        "h1": "Как обучать сотрудников, у которых нет компьютера (а иногда и интернета)",
        "card_title": "Как обучать сотрудников без компьютера и интернета",
        "lead": "Телефон, 15 минут между заказами и нестабильный интернет. Как учить тех, кто работает не в офисе.",
        "cover": ("app-downloads.png", "cover--phone", "Настройки загрузки видео для просмотра без интернета в приложении Edulab"),
        "cta": "Попробуйте обучение с телефона на своей команде: 7 дней бесплатно.",
        "related": ["short-courses-dlya-sotrudnikov", "kak-vybrat-platformu-dlya-kursov", "onboarding-novyh-sotrudnikov"],
        "body": """
<p>У курьера в Ташкенте есть телефон, 15 минут между заказами и нестабильный мобильный интернет. У сотрудника склада — смена на 12 часов и ни одного компьютера рядом. У выездного мастера в регионе связь «через раз». Курсы, рассчитанные на ноутбук, им не помогут.</p>

<h2>Где обычно ломается мобильное обучение</h2>
<ul>
  <li>Курс есть, но нормально открывается только с компьютера.</li>
  <li>Видео не грузится на мобильном интернете.</li>
  <li>Сотрудник не может спросить: «А что, если клиент…?»</li>
  <li>Руководитель не видит, кто действительно прошёл курс, а кто просто нажал «ок».</li>
</ul>

<h2>Что нужно, чтобы обучение работало на телефоне</h2>
<ol>
  <li><strong>Приложение, а не сайт.</strong> Вход по номеру телефона, крупные кнопки, продолжение с того места, где остановился.</li>
  <li><strong>Короткие уроки.</strong> 5–10 минут — столько есть между задачами.</li>
  <li><strong>Скачивание заранее.</strong> Загрузил видео по Wi-Fi в офисе или дома, смотришь в дороге без интернета.</li>
  <li><strong>Вопрос прямо из урока.</strong> Чат с инструктором внутри курса.</li>
  <li><strong>Тест в конце.</strong> Чтобы было видно не «открыл», а «понял».</li>
</ol>

<h2>Как это устроено в Edulab</h2>
<p>Сотрудник входит в приложение по номеру телефона и коду из SMS. На главной — его курсы, прогресс и кнопка «Продолжить». В настройках можно выбрать качество видео и скачивание только по Wi-Fi, чтобы не тратить мобильный трафик. Язык каждый выбирает сам: узбекский, русский или английский.</p>
<p>Инструкторы и администраторы в это время видят прогресс команды в веб-версии.</p>
<p>Почему для таких сотрудников лучше работают короткие уроки — в статье <a href="short-courses-dlya-sotrudnikov.html">про short courses</a>.</p>
""",
    },
]

BY_SLUG = {a["slug"]: a for a in ARTICLES}


def cover_html(article, prefix, eager=False):
    src, cls, alt = article["cover"]
    loading = "" if eager else ' loading="lazy"'
    return f'<div class="cover {cls}"><img src="{prefix}assets/img/{src}" alt="{esc(alt)}"{loading}></div>'


def card_html(article, prefix, featured=False, level="h2"):
    href = f"{prefix}blog/{article['slug']}.html"
    cls = "post-card post-card--featured" if featured else "post-card"
    return f"""
          <a class="{cls}" href="{href}" data-category="{article['cat']}">
            {cover_html(article, prefix, eager=featured)}
            <div class="post-card__body">
              <span class="post-card__cat">{CATS[article['cat']]}</span>
              <{level} class="post-card__title">{article['card_title']}</{level}>
              <p class="post-card__lead">{article['lead']}</p>
              <span class="post-card__meta">{article['minutes']} мин чтения</span>
            </div>
          </a>"""


def build_blog_list():
    prefix = ""
    featured = [a for a in ARTICLES if a.get("featured")]
    rest = [a for a in ARTICLES if not a.get("featured")]
    cards = [card_html(a, prefix, featured=True) for a in featured]
    for i, article in enumerate(rest):
        cards.append(card_html(article, prefix))
        # Баннер — обычная ячейка сетки в конце ленты: заполняет неполный последний ряд
        if i == len(rest) - 1:
            cards.append("""
          <aside class="posts-banner">
            <div>
              <b>Хотите попробовать на своей команде?</b>
              <p>Edulab: 7 дней полного доступа с первой минуты, без заявки и звонков.</p>
            </div>
            <a class="btn" href="#signup" data-link="signup">Начать бесплатно</a>
          </aside>""")

    chips = '\n            '.join(
        [f'<button class="chip" type="button" data-filter="all" aria-pressed="true">Все</button>']
        + [f'<button class="chip" type="button" data-filter="{key}" aria-pressed="false">{name}</button>' for key, name in CATS.items()]
    )

    page = head(
        prefix,
        "Блог о корпоративном обучении и LMS в Узбекистане | Edulab",
        "Как обучать сотрудников в Ташкенте и по всему Узбекистану: LMS, короткие курсы, адаптация новичков, обучение с телефона. Практичные статьи Edulab.",
    )
    page += header(prefix, "blog.html")
    page += f"""
  <main id="main">
    <section class="page-head">
      <div class="container">
        <h1 class="page-head__title">Блог о корпоративном обучении</h1>
        <p class="page-head__lead">Коротко и по делу: как компании в Ташкенте и по всему Узбекистану обучают сотрудников, запускают курсы и выбирают LMS.</p>
        <div class="chips" role="group" aria-label="Рубрики">
            {chips}
        </div>
      </div>
    </section>

    <section class="section">
      <div class="container">
        <div class="posts">{''.join(cards)}
        </div>
      </div>
    </section>
  </main>
"""
    page += footer(prefix, "blog.html")
    (SITE / "blog.html").write_text(page, encoding="utf-8")


def build_article(article):
    prefix = "../"
    schema = {
        "@context": "https://schema.org",
        "@type": "BlogPosting",
        "headline": article["h1"],
        "description": article["description"],
        "inLanguage": "ru",
        "datePublished": DATE_ISO,
        "author": {"@type": "Organization", "name": "Edulab"},
        "publisher": {"@type": "Organization", "name": "Edulab"},
    }
    extra = '  <script type="application/ld+json">' + json.dumps(schema, ensure_ascii=False) + "</script>\n"
    page = head(prefix, article["seo_title"], article["description"], og_type="article", extra=extra)
    page += header(prefix, f"blog/{article['slug']}.html")

    related = "".join(card_html(BY_SLUG[s], prefix, level="h3") for s in article["related"])

    page += f"""
  <main id="main">
    <article class="post">
      <header class="container container--narrow post__header">
        <nav aria-label="Навигация по сайту">
          <ol class="breadcrumbs">
            <li><a href="{prefix}index.html">Главная</a></li>
            <li><a href="{prefix}blog.html">Блог</a></li>
            <li aria-current="page">{article['card_title']}</li>
          </ol>
        </nav>
        <span class="eyebrow post__cat">{CATS[article['cat']]}</span>
        <h1 class="post__title">{article['h1']}</h1>
        <p class="post__meta">{article['minutes']} мин чтения · <time datetime="{DATE_ISO}">{DATE_HUMAN}</time></p>
        <div class="post__cover">{cover_html(article, prefix, eager=True)}</div>
      </header>

      <div class="container container--narrow">
        <div class="prose">
{article['body'].strip()}
        </div>

        <aside class="post-cta">
          <b>{article['cta']}</b>
          <p>Регистрация по номеру телефона, доступ сразу, без заявки и звонков.</p>
          <a class="btn btn--primary" href="#signup" data-link="signup">Начать бесплатно</a>
        </aside>
      </div>
    </article>

    <section class="related" aria-labelledby="related-title">
      <div class="container">
        <h2 class="related__title" id="related-title">Читайте также</h2>
        <div class="posts">{related}
        </div>
      </div>
    </section>
  </main>
"""
    page += footer(prefix, f"blog/{article['slug']}.html")
    (SITE / "blog" / f"{article['slug']}.html").write_text(page, encoding="utf-8")


if __name__ == "__main__":
    sys.exit("Этот файл хранит русские статьи. Собирайте блог командой: python3 tools/build_site_blog.py site")
