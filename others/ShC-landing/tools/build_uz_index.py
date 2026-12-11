"""Собирает uz/index.html из index.html: перевод фраз, пути, язык, переключатель RU/UZ.
Запуск: python3 -I build_uz_index.py /путь/к/edulab/site
"""
import re
import sys
from pathlib import Path

SITE = Path(sys.argv[1])

# Русская фраза (как в разметке, пробелы нормализованы) → узбекский перевод (латиница)
T = [
    ("Корпоративное обучение без сложного внедрения. Зарегистрируйтесь, добавьте сотрудников и запустите первый курс сегодня. 7 дней бесплатно. Ташкент, Узбекистан.",
     "Murakkab joriy etishsiz korporativ taʼlim. Roʻyxatdan oʻting, xodimlarni qoʻshing va birinchi kursni bugunoq ishga tushiring. 7 kun bepul. Toshkent, Oʻzbekiston."),
    ("Edulab — корпоративное обучение без сложного внедрения", "Edulab — murakkab joriy etishsiz korporativ taʼlim"),
    ("Зарегистрируйтесь, добавьте сотрудников и запустите первый курс сегодня. 7 дней бесплатно.",
     "Roʻyxatdan oʻting, xodimlarni qoʻshing va birinchi kursni bugunoq ishga tushiring. 7 kun bepul."),
    ("Edulab — на главную", "Edulab — bosh sahifaga"),
    ("Основное меню", "Asosiy menyu"),
    ("Язык сайта", "Sayt tili"),
    ("Открыть меню", "Menyuni ochish"),
    ("Мобильное меню", "Mobil menyu"),
    ("Главная страница сотрудника в Edulab: назначенные курсы, каталог и лента анонсов компании",
     "Edulabda xodimning bosh sahifasi: tayinlangan kurslar, katalog va kompaniya eʼlonlari lentasi"),
    ("Форма создания рабочего пространства: название компании, отрасль, размер команды и имя",
     "Ish maydonini yaratish shakli: kompaniya nomi, soha, jamoa hajmi va ism"),
    ("Страница «Моё обучение»: серия дней, график времени обучения, статистика и назначенные курсы",
     "«Mening oʻqishim» sahifasi: kunlar seriyasi, oʻqish vaqti grafigi, statistika va tayinlangan kurslar"),
    ("Настройки курса: тип записи, обязательное обучение, срок доступа и выбор аудитории",
     "Kurs sozlamalari: yozilish turi, majburiy oʻqish, kirish muddati va auditoriyani tanlash"),
    ("Настройки организации: данные компании, фирменный цвет, логотипы и шрифты",
     "Tashkilot sozlamalari: kompaniya maʼlumotlari, korporativ rang, logotiplar va shriftlar"),
    ("Список анонсов компании с аудиторией: все сотрудники, отдел, новые сотрудники, руководители",
     "Auditoriyasi koʻrsatilgan kompaniya eʼlonlari roʻyxati: barcha xodimlar, boʻlim, yangi xodimlar, rahbarlar"),
    ("Чат с инструктором в мобильном приложении Edulab", "Edulab mobil ilovasida instruktor bilan chat"),
    ("Главный экран приложения Edulab: обязательный курс с прогрессом и статистика обучения",
     "Edulab ilovasining bosh ekrani: progressi koʻrsatilgan majburiy kurs va oʻqish statistikasi"),
    ("Настройки загрузки видео в приложении: качество, загрузка только по Wi-Fi, занятое место",
     "Ilovada videoni yuklab olish sozlamalari: sifat, faqat Wi-Fi orqali yuklash, band joy"),
    ("Edulab — корпоративная LMS для обучения сотрудников в Узбекистане", "Edulab — Oʻzbekistonda xodimlarni oʻqitish uchun korporativ LMS"),
    ("Перейти к содержанию", "Asosiy mazmunga oʻtish"),
    ("Возможности", "Imkoniyatlar"),
    ("Как начать", "Qanday boshlash"),
    ("Тарифы", "Tariflar"),
    ("Блог", "Blog"),
    ("Войти", "Kirish"),
    ("Начать бесплатно", "Bepul boshlash"),
    ("Корпоративная LMS-платформа", "Korporativ LMS platforma"),
    ("Корпоративное обучение", "Korporativ taʼlim"),
    ("без&nbsp;сложного внедрения", "murakkab&nbsp;joriy etishsiz"),
    ("Зарегистрируйтесь, добавьте сотрудников и запустите первый курс уже сегодня. Без своих серверов, IT-отдела и заявок на демо.",
     "Roʻyxatdan oʻting, xodimlarni qoʻshing va birinchi kursni bugunoq ishga tushiring. Oʻz serverlaringiz, IT boʻlimi va demo uchun arizalarsiz."),
    ("Как это работает", "Bu qanday ishlaydi"),
    ("7 дней бесплатно", "7 kun bepul"),
    ("Регистрация по номеру телефона", "Telefon raqami orqali roʻyxatdan oʻtish"),
    ("Доступ сразу после регистрации", "Roʻyxatdan oʻtgach darhol kirish"),
    ("Всё обучение компании в&nbsp;одной цифровой среде", "Kompaniyaning butun taʼlimi&nbsp;yagona raqamli muhitda"),
    ("Edulab связывает структуру компании, людей и обучение: каждый видит своё, а руководство видит общую картину.",
     "Edulab kompaniya tuzilmasi, odamlar va taʼlimni bogʻlaydi: har kim oʻziga tegishlisini koʻradi, rahbariyat esa umumiy manzarani."),
    ("Организация", "Tashkilot"),
    ("Структура компании и департаменты.", "Kompaniya tuzilmasi va departamentlar."),
    ("Инструкторы", "Instruktorlar"),
    ("Создают курсы и делятся опытом.", "Kurslar yaratadi va tajriba ulashadi."),
    ("Сотрудники", "Xodimlar"),
    ("Учатся по назначенным курсам.", "Tayinlangan kurslar boʻyicha oʻqiydi."),
    ("Обучение", "Taʼlim"),
    ("Доступ к курсам и прогресс каждого.", "Kurslarga kirish va har birining progressi."),
    ("Запуск за 4&nbsp;шага", "4&nbsp;qadamda ishga tushirish"),
    ("Вход в Edulab по номеру телефона", "Edulabga telefon raqami orqali kirish"),
    ("Регистрация", "Roʻyxatdan oʻtish"),
    ("Вводите номер телефона и код из SMS. Без паролей и писем на почту.",
     "Telefon raqamingiz va SMS kodni kiritasiz. Parol va elektron pochtaga xatlarsiz."),
    ("Рабочее пространство", "Ish maydoni"),
    ("Одна короткая форма: название компании, отрасль, размер команды и ваше имя. Нажимаете «Создать», и платформа готова. Отделы и должности можно добавить сразу или позже.",
     "Bitta qisqa shakl: kompaniya nomi, soha, jamoa hajmi va ismingiz. «Yaratish» tugmasini bosasiz va platforma tayyor. Boʻlimlar va lavozimlarni darhol yoki keyinroq qoʻshish mumkin."),
    ("Добавление команды", "Jamoani qoʻshish"),
    ("Добавляете сотрудников и инструкторов, назначаете роли.", "Xodimlar va instruktorlarni qoʻshasiz, rollarni belgilaysiz."),
    ("Начало обучения", "Oʻqitishni boshlash"),
    ("Создаёте курсы, назначаете их сотрудникам и следите за прогрессом.", "Kurslar yaratasiz, ularni xodimlarga tayinlaysiz va progressni kuzatasiz."),
    ("Не нужны внедренцы, консультанты и технические специалисты. Если что-то непонятно, поможем по телефону.",
     "Joriy etuvchilar, maslahatchilar va texnik mutaxassislar kerak emas. Biror narsa tushunarsiz boʻlsa, telefon orqali yordam beramiz."),
    ("У каждого свой кабинет и&nbsp;свои задачи", "Har kimning oʻz kabineti va&nbsp;oʻz vazifalari"),
    ("Сотрудник", "Xodim"),
    ("Инструктор", "Instruktor"),
    ("Администратор", "Administrator"),
    ("Учится в удобное время, с компьютера или телефона.", "Qulay vaqtda, kompyuter yoki telefondan oʻqiydi."),
    ("Назначенные и обязательные курсы на главной, кнопка «Продолжить» с места, где остановился",
     "Bosh sahifada tayinlangan va majburiy kurslar, toʻxtagan joydan davom ettiradigan «Davom etish» tugmasi"),
    ("Каталог курсов компании: на открытые курсы можно записаться самому", "Kompaniya kurslari katalogi: ochiq kurslarga oʻzi yozilishi mumkin"),
    ("Личная статистика: время обучения, пройденные уроки и тесты, средний балл", "Shaxsiy statistika: oʻqish vaqti, oʻtilgan darslar va testlar, oʻrtacha ball"),
    ("Серия дней обучения, которая мотивирует заниматься регулярно", "Muntazam shugʻullanishga undaydigan oʻqish kunlari seriyasi"),
    ("Сертификат после прохождения курса", "Kursni tamomlagach sertifikat"),
    ("Анонсы компании и чаты", "Kompaniya eʼlonlari va chatlar"),
    ("Моё обучение", "Mening oʻqishim"),
    ("Делится опытом и обучает коллег.", "Tajriba ulashadi va hamkasblarni oʻqitadi."),
    ("Собирает курс из глав и уроков: видео, текст, файлы, тесты", "Kursni boblar va darslardan yigʻadi: video, matn, fayllar, testlar"),
    ("Перед публикацией видит, что ещё не заполнено в курсе", "Nashr qilishdan oldin kursda nima toʻldirilmaganini koʻradi"),
    ("Выбирает, для кого курс: вся компания, отделы или конкретные сотрудники", "Kurs kim uchun ekanini tanlaydi: butun kompaniya, boʻlimlar yoki aniq xodimlar"),
    ("Делает курс обязательным и задаёт срок доступа", "Kursni majburiy qiladi va kirish muddatini belgilaydi"),
    ("Видит прогресс каждого ученика", "Har bir oʻquvchining progressini koʻradi"),
    ("Настройки курса", "Kurs sozlamalari"),
    ("Управляет компанией на платформе.", "Platformada kompaniyani boshqaradi."),
    ("Сотрудники, отделы и должности", "Xodimlar, boʻlimlar va lavozimlar"),
    ("Роли и права доступа", "Rollar va kirish huquqlari"),
    ("Анонсы для всей компании или отдельных групп", "Butun kompaniya yoki alohida guruhlar uchun eʼlonlar"),
    ("Брендинг: цвет, логотип и шрифты компании", "Brending: kompaniya rangi, logotipi va shriftlari"),
    ("Подписка, оплата и история платежей", "Obuna, toʻlov va toʻlovlar tarixi"),
    ("Настройки организации", "Tashkilot sozlamalari"),
    ("Знания экспертов работают на&nbsp;всю команду", "Ekspertlar bilimi&nbsp;butun jamoaga xizmat qiladi"),
    ("Лучшие специалисты компании становятся инструкторами: создают курсы и обучают коллег. Опыт остаётся в компании, даже когда сотрудник уходит.",
     "Kompaniyaning eng yaxshi mutaxassislari instruktorga aylanadi: kurslar yaratadi va hamkasblarini oʻqitadi. Xodim ketsa ham, tajriba kompaniyada qoladi."),
    ("Без методистов", "Metodistlarsiz"),
    ("Курсы пишут те, кто знает работу изнутри.", "Kurslarni ishni ichidan biladiganlar yozadi."),
    ("Несколько инструкторов", "Bir nechta instruktor"),
    ("Свои в каждом отделе, на тарифе Large и выше.", "Har bir boʻlimda oʻz instruktorlari, Large tarifi va undan yuqorida."),
    ("Прогресс на виду", "Progress koʻz oldingizda"),
    ("Видно, кто прошёл курс, а кому нужно повторить.", "Kim kursni tamomlagani va kimga takrorlash kerakligi koʻrinib turadi."),
    ("Чаты", "Chatlar"),
    ("Вопрос инструктору прямо из урока.", "Instruktorga savol toʻgʻridan-toʻgʻri darsdan."),
    ("Анонсы", "Eʼlonlar"),
    ("Учёба, чаты и новости в&nbsp;одном месте", "Taʼlim, chatlar va yangiliklar&nbsp;bir joyda"),
    ("Без переключения между LMS, мессенджером и рассылкой.", "LMS, messenjer va xabarnomalar oʻrtasida almashib yurmasdan."),
    ("Курсы и личный прогресс.", "Kurslar va shaxsiy progress."),
    ("Новости для всей компании или отдельных групп.", "Butun kompaniya yoki alohida guruhlar uchun yangiliklar."),
    ("Обучение всегда под рукой", "Taʼlim doim qoʻl ostida"),
    ("Вход за минуту", "Bir daqiqada kirish"),
    ("Новости компании", "Kompaniya yangiliklari"),
    ("Видео, тексты и тесты", "Video, matnlar va testlar"),
    ("Без интернета", "Internetsiz"),
    ("Учиться можно в офисе, в дороге и даже без интернета.", "Ofisda, yoʻlda va hatto internetsiz ham oʻqish mumkin."),
    ("Телефон или почта и код из SMS, без паролей.", "Telefon yoki pochta va SMS kod, parolsiz."),
    ("Всё на главной", "Hammasi bosh sahifada"),
    ("Курсы, прогресс и кнопка «Продолжить». Серия дней и сертификаты.", "Kurslar, progress va «Davom etish» tugmasi. Kunlar seriyasi va sertifikatlar."),
    ("Анонсы в приложении, с комментариями.", "Ilovada izohlar bilan eʼlonlar."),
    ("Результат теста виден сразу.", "Test natijasi darhol koʻrinadi."),
    ("Чат с инструктором", "Instruktor bilan chat"),
    ("Вопрос прямо из урока.", "Savol toʻgʻridan-toʻgʻri darsdan."),
    ("Видео можно скачать заранее и смотреть офлайн.", "Videoni oldindan yuklab olib, oflayn koʻrish mumkin."),
    ("Узбекский, русский и английский. Светлая и тёмная тема.", "Oʻzbek, rus va ingliz tillari. Yorugʻ va qorongʻi mavzu."),
    ("Не нужно:", "Kerak emas:"),
    ("Сервер", "Server"),
    ("Развёртывание", "Joylashtirish"),
    ("Настройка", "Sozlash"),
    ("Обслуживание", "Texnik xizmat"),
    ("Технику мы берём на&nbsp;себя", "Texnik ishlarni&nbsp;oʻz zimmamizga olamiz"),
    ("Обновления, безопасность и поддержка входят в тариф.", "Yangilanishlar, xavfsizlik va qoʻllab-quvvatlash tarifga kiradi."),
    ("Обучение без интернета", "Internetsiz oʻqish"),
    ("Конструктор курсов", "Kurslar konstruktori"),
    ("Гибкое назначение", "Moslashuvchan tayinlash"),
    ("Обязательное обучение", "Majburiy oʻqish"),
    ("Пометка «обязательный курс» и срок доступа.", "«Majburiy kurs» belgisi va kirish muddati."),
    ("Medium и выше", "Medium va undan yuqori"),
    ("Тесты и сертификаты", "Testlar va sertifikatlar"),
    ("Анонсы и чаты", "Eʼlonlar va chatlar"),
    ("Структура компании", "Kompaniya tuzilmasi"),
    ("Отделы, должности, роли и права доступа.", "Boʻlimlar, lavozimlar, rollar va kirish huquqlari."),
    ("Всё для обучения сотрудников", "Xodimlarni oʻqitish uchun hammasi"),
    ("Курсы новичкам автоматически", "Yangi xodimlarga kurslar avtomatik"),
    ("Назначьте курс отделу, и каждый новичок получит его сам.", "Kursni boʻlimga tayinlang — har bir yangi xodim uni oʻzi oladi."),
    ("Видео можно скачать и смотреть офлайн.", "Videoni yuklab olib, oflayn koʻrish mumkin."),
    ("Уроки из видео, текста, файлов и тестов.", "Video, matn, fayl va testlardan iborat darslar."),
    ("Всей компании, отделу или конкретным людям. Открытые курсы — в каталоге.", "Butun kompaniyaga, boʻlimga yoki aniq xodimlarga. Ochiq kurslar — katalogda."),
    ("Проверка знаний и сертификат за курс.", "Bilimni tekshirish va kurs uchun sertifikat."),
    ("Личная статистика", "Shaxsiy statistika"),
    ("Время, уроки, баллы за тесты и серия дней.", "Vaqt, darslar, test ballari va kunlar seriyasi."),
    ("Новости с комментариями и чаты для вопросов.", "Izohli yangiliklar va savollar uchun chatlar."),
    ("Ваш цвет, логотипы и шрифты.", "Sizning rangingiz, logotiplar va shriftlar."),
    ("Узбекский, русский и английский.", "Oʻzbek, rus va ingliz tillari."),
    ("Свой брендинг", "Oʻz brendingingiz"),
    ("Large и выше", "Large va undan yuqori"),
    ("Три языка и тёмная тема", "Uch til va qorongʻi mavzu"),
    ("Выберите тариф под размер команды", "Jamoa hajmiga mos tarifni tanlang"),
    ("7 дней бесплатно. Тариф выбираете после демо-периода.", "7 kun bepul. Tarifni demo davridan keyin tanlaysiz."),
    ("до 10 сотрудников", "10 nafargacha xodim"),
    ("сум", "soʻm"),
    ("за сотрудника в месяц", "bir xodim uchun oyiga"),
    ("Пакет: 599&nbsp;990 сум в месяц за 10 сотрудников", "Paket: oyiga 599&nbsp;990 soʻm, 10 nafar xodim uchun"),
    ("До 5 активных курсов", "5 tagacha faol kurs"),
    ("Управление пользователями", "Foydalanuvchilarni boshqarish"),
    ("Поддержка по email", "Email orqali qoʻllab-quvvatlash"),
    ("11–50 сотрудников", "11–50 nafar xodim"),
    ("Пакет: 5&nbsp;999&nbsp;950 сум в месяц за 50 сотрудников", "Paket: oyiga 5&nbsp;999&nbsp;950 soʻm, 50 nafar xodim uchun"),
    ("Всё из Small", "Small tarifidagi hamma narsa"),
    ("Оценка знаний по курсам", "Kurslar boʻyicha bilimlarni baholash"),
    ("Сертификаты", "Sertifikatlar"),
    ("Популярный", "Ommabop"),
    ("51–100 сотрудников", "51–100 nafar xodim"),
    ("Самая выгодная цена за сотрудника", "Bir xodim uchun eng qulay narx"),
    ("Пакет: 8&nbsp;999&nbsp;900 сум в месяц за 100 сотрудников", "Paket: oyiga 8&nbsp;999&nbsp;900 soʻm, 100 nafar xodim uchun"),
    ("Всё из Medium", "Medium tarifidagi hamma narsa"),
    ("Расширенные отчёты", "Kengaytirilgan hisobotlar"),
    ("Аналитика по департаментам", "Departamentlar boʻyicha tahlil"),
    ("больше 100 сотрудников", "100 nafardan ortiq xodim"),
    ("По запросу", "Soʻrov boʻyicha"),
    ("индивидуальные условия", "individual shartlar"),
    ("Всё из Large", "Large tarifidagi hamma narsa"),
    ("Без лимита сотрудников", "Xodimlar soni cheklanmagan"),
    ("Персональный менеджер", "Shaxsiy menejer"),
    ("Индивидуальное подключение", "Individual ulash"),
    ("Расширенная безопасность", "Kengaytirilgan xavfsizlik"),
    ("Связаться с нами", "Biz bilan bogʻlanish"),
    ("7 дней бесплатно на любом тарифе. Оплачивается пакет целиком по верхней границе тарифа.",
     "Har qanday tarifda 7 kun bepul. Paket tarifning yuqori chegarasi boʻyicha toʻliq toʻlanadi."),
    ("Частые вопросы", "Koʻp beriladigan savollar"),
    ("Не нашли ответ? Позвоните в отдел продаж:", "Javob topmadingizmi? Savdo boʻlimiga qoʻngʻiroq qiling:"),
    ("Что нужно, чтобы начать?", "Boshlash uchun nima kerak?"),
    ("Только номер телефона. Регистрируетесь и сразу попадаете в платформу. Устанавливать ничего не нужно.",
     "Faqat telefon raqami. Roʻyxatdan oʻtasiz va darhol platformaga kirasiz. Hech narsa oʻrnatish shart emas."),
    ("Сколько стоит?", "Qancha turadi?"),
    ("От 59 999 сум за сотрудника в месяц. Оплачивается пакет по верхней границе тарифа: например, Medium стоит 5 999 950 сум в месяц за 50 сотрудников. Первые 7 дней бесплатно.",
     "Bir xodim uchun oyiga 59 999 soʻmdan. Paket tarifning yuqori chegarasi boʻyicha toʻlanadi: masalan, Medium 50 nafar xodim uchun oyiga 5 999 950 soʻm turadi. Dastlabki 7 kun bepul."),
    ("Что будет после демо-периода?", "Demo davridan keyin nima boʻladi?"),
    ("После окончания демо-периода с вами свяжется наш специалист: узнает, как всё прошло, и ответит на вопросы. Если решите продолжить, оформим подписку на подходящий тариф, и все курсы, сотрудники и прогресс сохранятся. Если нет, данные вашей компании будут удалены.",
     "Demo davri tugagach, mutaxassisimiz siz bilan bogʻlanadi: hammasi qanday oʻtganini soʻraydi va savollaringizga javob beradi. Davom ettirishga qaror qilsangiz, mos tarifga obunani rasmiylashtiramiz, barcha kurslar, xodimlar va progress saqlanib qoladi. Aks holda kompaniyangiz maʼlumotlari oʻchiriladi."),
    ("Нужен ли IT-специалист?", "IT mutaxassis kerakmi?"),
    ("Нет. Платформа работает на наших серверах, а настройку компании, сотрудников и курсов делает администратор через обычный интерфейс.",
     "Yoʻq. Platforma bizning serverlarimizda ishlaydi, kompaniya, xodimlar va kurslarni esa administrator oddiy interfeys orqali sozlaydi."),
    ("Как сотрудник попадает на платформу?", "Xodim platformaga qanday kiradi?"),
    ("Администратор добавляет его в компанию. После этого сотрудник входит по номеру телефона или почте с кодом из SMS, пароль не нужен.",
     "Administrator uni kompaniyaga qoʻshadi. Shundan soʻng xodim telefon raqami yoki pochta orqali SMS kod bilan kiradi, parol kerak emas."),
    ("Кто создаёт курсы?", "Kurslarni kim yaratadi?"),
    ("Инструкторы, то есть ваши сотрудники с ролью «Инструктор». Они создают курсы, управляют ими и видят прогресс учеников.",
     "Instruktorlar, yaʼni «Instruktor» roli berilgan xodimlaringiz. Ular kurslar yaratadi, ularni boshqaradi va oʻquvchilar progressini koʻradi."),
    ("Какие материалы можно добавлять в курсы?", "Kurslarga qanday materiallar qoʻshish mumkin?"),
    ("Видео, текст и файлы. Для проверки знаний есть тесты.", "Video, matn va fayllar. Bilimlarni tekshirish uchun testlar bor."),
    ("Как сотрудники узнают о курсах?", "Xodimlar kurslar haqida qanday bilib oladi?"),
    ("Инструктор выбирает, для кого курс: вся компания, отделы или конкретные сотрудники. Курс сразу появляется у них на главной и в уведомлениях. Если курс назначен на всю компанию или отдел, новые сотрудники получают его автоматически.",
     "Instruktor kurs kim uchun ekanini tanlaydi: butun kompaniya, boʻlimlar yoki aniq xodimlar. Kurs darhol ularning bosh sahifasida va bildirishnomalarda paydo boʻladi. Agar kurs butun kompaniya yoki boʻlimga tayinlangan boʻlsa, yangi xodimlar uni avtomatik oladi."),
    ("Можно ли учиться с телефона?", "Telefondan oʻqish mumkinmi?"),
    ("Да. В приложении Edulab сотрудник проходит курсы, сдаёт тесты, получает сертификаты, пишет инструктору, читает анонсы компании и скачивает видео, чтобы смотреть без интернета. Инструкторы и администраторы работают в веб-версии.",
     "Ha. Edulab ilovasida xodim kurslarni oʻtadi, test topshiradi, sertifikat oladi, instruktorga yozadi, kompaniya eʼlonlarini oʻqiydi va internetsiz koʻrish uchun videolarni yuklab oladi. Instruktorlar va administratorlar veb-versiyada ishlaydi."),
    ("На каких языках работает платформа?", "Platforma qaysi tillarda ishlaydi?"),
    ("На узбекском, русском и английском. Каждый сотрудник может выбрать удобный ему язык.",
     "Oʻzbek, rus va ingliz tillarida. Har bir xodim oʻziga qulay tilni tanlashi mumkin."),
    ("Можно ли оформить платформу в стиле компании?", "Platformani kompaniya uslubida bezash mumkinmi?"),
    ("Да. На тарифе Large и выше можно выбрать фирменный цвет, загрузить логотип и задать шрифты.",
     "Ha. Large tarifi va undan yuqorida korporativ rangni tanlash, logotip yuklash va shriftlarni belgilash mumkin."),
    ("Где хранятся данные?", "Maʼlumotlar qayerda saqlanadi?"),
    ("Платформа работает на серверах Edulab, своё оборудование компании не нужно. Доступ к данным разграничен по ролям: сотрудник, инструктор и администратор видят только то, что относится к их работе.",
     "Platforma Edulab serverlarida ishlaydi, kompaniyaga oʻz uskunasi kerak emas. Maʼlumotlarga kirish rollar boʻyicha ajratilgan: xodim, instruktor va administrator faqat oʻz ishiga tegishli narsalarni koʻradi."),
    ("Чем Edulab отличается от других LMS?", "Edulab boshqa LMS tizimlaridan nimasi bilan farq qiladi?"),
    ("Не нужны внедрение, заявка и ожидание демо: вы регистрируетесь и пользуетесь сразу. Плюс в одном приложении есть обучение, чат с инструктором и анонсы компании, а видео можно смотреть без интернета.",
     "Joriy etish, ariza va demoni kutish kerak emas: roʻyxatdan oʻtasiz va darhol foydalanasiz. Bundan tashqari, bitta ilovada taʼlim, instruktor bilan chat va kompaniya eʼlonlari bor, videoni esa internetsiz koʻrish mumkin."),
    ("Готовы организовать обучение в&nbsp;своей компании?", "Kompaniyangizda taʼlimni&nbsp;yoʻlga qoʻyishga tayyormisiz?"),
    ("Зарегистрируйтесь в Edulab, настройте рабочее пространство и начните развивать команду уже сегодня.",
     "Edulabda roʻyxatdan oʻting, ish maydonini sozlang va jamoani bugunoq rivojlantirishni boshlang."),
    ("Начать бесплатно: 7 дней", "Bepul boshlash: 7 kun"),
    ("Остались вопросы? Отдел продаж:", "Savollar qoldimi? Savdo boʻlimi:"),
    ("Корпоративная LMS-платформа для обучения сотрудников. Ташкент, Узбекистан.", "Xodimlarni oʻqitish uchun korporativ LMS platforma. Toshkent, Oʻzbekiston."),
    ("Продукт", "Mahsulot"),
    ("Ресурсы", "Resurslar"),
    ("Вход", "Kirish"),
    ("Контакты", "Kontaktlar"),
    ("Отдел продаж", "Savdo boʻlimi"),
    ("Ташкент, Узбекистан", "Toshkent, Oʻzbekiston"),
    ("Политика конфиденциальности", "Maxfiylik siyosati"),
    ("Условия использования", "Foydalanish shartlari"),
    # --- Текущий дизайн: первый экран и метки разделов ---
    ("без сложного внедрения", "murakkab joriy etishsiz"),
    ("Зарегистрируйтесь, добавьте сотрудников и запустите первый курс уже сегодня. Без своих серверов, IT-отдела и&nbsp;заявок на&nbsp;демо.",
     "Roʻyxatdan oʻting, xodimlarni qoʻshing va birinchi kursni bugunoq ishga tushiring. Oʻz serverlaringiz, IT boʻlimi va&nbsp;demo uchun&nbsp;arizalarsiz."),
    ("Интерфейс Edulab", "Edulab interfeysi"),
    ("Платформа", "Platforma"),
    ("Запуск", "Ishga tushirish"),
    ("Роли", "Rollar"),
    ("Общение", "Muloqot"),
    ("Приложение", "Ilova"),
    ("Инфраструктура", "Infratuzilma"),
    ("Вопросы", "Savollar"),
    ("Эксперты", "Ekspertlar"),
    # Блок «О команде»
    ("О команде", "Jamoa haqida"),
    ("Делаем LMS в&nbsp;Ташкенте", "Toshkentda LMS&nbsp;yaratamiz"),
    ("Edulab — команда из Ташкента. Семь лет мы делаем системы обучения для университетов. Edulab Corp вырос из этого опыта: мы убрали всё лишнее и оставили то, что нужно компаниям.",
     "Edulab — Toshkentdagi jamoa. Yetti yildan beri universitetlar uchun taʼlim tizimlarini yaratib kelmoqdamiz. Edulab Corp shu tajriba asosida paydo boʻldi: ortiqcha narsalarni olib tashladik va kompaniyalarga kerak boʻlganini qoldirdik."),
    ("лет", "yil"),          # мелкая подпись рядом с цифрой «7» в плитке
    ("Лет опыта", "Yillik tajriba"),
    ("Создаём системы обучения для вузов и компаний", "OTM va kompaniyalar uchun taʼlim tizimlarini yaratamiz"),
    ("Специалистов", "Mutaxassis"),
    ("Разрабатываем, поддерживаем и развиваем платформу", "Platformani ishlab chiqamiz, qoʻllab-quvvatlaymiz va rivojlantiramiz"),
    ("Проектов", "Loyiha"),
    ("Образовательные платформы, которые мы запустили", "Biz ishga tushirgan taʼlim platformalari"),
    ("Университеты, которые пользуются решениями Edulab", "Edulab yechimlaridan foydalanadigan universitetlar"),
]


def flex(text):
    """Регулярка для фразы: любые пробелы/переносы между словами."""
    return r"\s+".join(re.escape(part) for part in text.split())


src = (SITE / "index.html").read_text(encoding="utf-8")

# Комментарии не переводим: вынимаем и возвращаем после замен
comments = []
def stash(m):
    comments.append(m.group(0))
    return f"\x00{len(comments) - 1}\x00"
html = re.sub(r"<!--.*?-->", stash, src, flags=re.S)

missing = []
for ru, uz in sorted(T, key=lambda p: len(p[0]), reverse=True):
    # фраза — целиком текст узла (между > и <) или целиком значение атрибута
    pattern = r'(>\s*|=")' + flex(ru) + r'(\s*<|")'
    html, n = re.subn(pattern, lambda m: m.group(1) + uz + m.group(2), html)
    if n == 0:
        missing.append(ru)

html = re.sub(r"\x00(\d+)\x00", lambda m: comments[int(m.group(1))], html)

# Заголовок первого экрана: в узбекском определение стоит перед словом
html = re.sub(
    r'(<h1 class="hero__title">)\s*Korporativ taʼlim\s*<span class="hero__title-accent">murakkab&nbsp;joriy etishsiz</span>\s*(</h1>)',
    r'\1\n            <span class="hero__title-accent">Murakkab joriy&nbsp;etishsiz</span> korporativ&nbsp;taʼlim\n          \2',
    html,
)
# То же для второго варианта дизайна (градиентная строка и перенос)
html = re.sub(
    r'(<h1 class="hero__title[^"]*"[^>]*>)\s*Korporativ taʼlim<br>\s*<span class="text-gradient">murakkab joriy etishsiz</span>\s*(</h1>)',
    r'\1\n            <span class="text-gradient">Murakkab joriy etishsiz</span><br>\n            korporativ taʼlim\n          \2',
    html,
)

# Язык страницы
html = html.replace('<html lang="ru">', '<html lang="uz">')
html = html.replace('content="ru_RU"', 'content="uz_UZ"')

# Переключатель языка: RU ведёт на русскую страницу, UZ — текущая
html = html.replace('<a href="index.html" aria-current="true" lang="ru">RU</a>', '<a href="../index.html" lang="ru">RU</a>')
html = html.replace('<a href="uz/index.html" lang="uz">UZ</a>', '<a href="index.html" aria-current="true" lang="uz">UZ</a>')

# Пути к общим файлам: страница лежит на уровень глубже
html = re.sub(r'((?:src|href|content)=")assets/', r"\1../assets/", html)

# Подписи кнопки меню для скрипта
html = html.replace('class="header__burger" type="button"',
                    'class="header__burger" type="button" data-label-open="Menyuni ochish" data-label-close="Menyuni yopish"')

(SITE / "uz").mkdir(exist_ok=True)
(SITE / "uz" / "index.html").write_text(html, encoding="utf-8")

# Проверка: кириллица вне комментариев
visible = re.sub(r"<!--.*?-->", "", html, flags=re.S)
left = sorted(set(m.group(0).strip() for m in re.finditer(r"[^<>\"]*[А-Яа-яЁё][^<>\"]*", visible)))
print("Не найдены в разметке:", missing or "нет")
print("Осталась кириллица:", left or "нет")
