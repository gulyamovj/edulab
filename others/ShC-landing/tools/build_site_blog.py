"""Генератор блога Edulab на двух языках.

Русские статьи берутся из build_blog.py (список ARTICLES), узбекские — из uz_articles.py.
Собирает: blog.html, blog/<slug>.html, uz/blog.html, uz/blog/<slug>.html.
Запуск: python3 -I build_site_blog.py /путь/к/edulab/site
"""
import html
import json
import sys
from pathlib import Path

SITE = Path(sys.argv[1])
HERE = Path(__file__).resolve().parent
DATE_ISO = "2026-11-25"      # TODO: заменить на реальную дату публикации
VERSION = "v2-44"             # версия CSS/JS: меняется при обновлении стилей и скриптов
ARROW = ('<span class="btn__arrow" aria-hidden="true"><svg viewBox="0 0 20 20" fill="none" stroke="currentColor" '
         'stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 10h12M11 5l5 5-5 5"/></svg></span>')
FONTS = "https://fonts.googleapis.com/css2?family=Inter+Tight:wght@300;400;500&family=Inter:wght@400;500;600&display=swap"

# Русские статьи: берём только литерал ARTICLES из старого генератора
_src = (HERE / "build_blog.py").read_text(encoding="utf-8")
_ns = {}
exec(_src[_src.index("ARTICLES = ["):_src.index("BY_SLUG =")], _ns)
RU_ARTICLES = _ns["ARTICLES"]

sys.path.insert(0, str(HERE))
from uz_articles import ARTICLES as UZ_ARTICLES  # noqa: E402

RU_TO_UZ = {a["ru_slug"]: a["slug"] for a in UZ_ARTICLES}
UZ_TO_RU = {v: k for k, v in RU_TO_UZ.items()}

LANGS = {
    "ru": {
        "root": "",
        "html_lang": "ru",
        "locale": "ru_RU",
        "date_human": "25 ноября 2026",
        "cats": {"corp": "Корпоративное обучение", "lms": "LMS и платформы", "onboarding": "Адаптация", "formats": "Форматы обучения"},
        "skip": "Перейти к содержанию",
        "logo_label": "Edulab — на главную",
        "menu_main": "Основное меню", "menu_mobile": "Мобильное меню",
        "menu_open": "Открыть меню", "menu_close": "Закрыть меню",
        "lang_label": "Язык сайта",
        "nav": ["Возможности", "Как начать", "Тарифы", "FAQ", "Блог"],
        "login": "Войти", "signup": "Начать бесплатно",
        "footer_desc": "Корпоративная LMS-платформа для обучения сотрудников. Ташкент, Узбекистан.",
        "footer_heads": ["Продукт", "Ресурсы", "Контакты"],
        "footer_product": ["Возможности", "Как начать", "Тарифы", "Частые вопросы"],
        "footer_resources": ["Блог", "Регистрация", "Вход"],
        "footer_contacts": ["Отдел продаж", "Ташкент, Узбекистан"],
        "legal": ["Политика конфиденциальности", "Условия использования"],
        "min_read": "{n} мин чтения",
        "home": "Главная", "blog": "Блог", "crumbs": "Навигация по сайту",
        "related": "Читайте также",
        "cta_sub": "Регистрация по номеру телефона, доступ сразу, без заявки и звонков.",
        "blog_seo_title": "Блог о корпоративном обучении и LMS в Узбекистане | Edulab",
        "blog_desc": "Как обучать сотрудников в Ташкенте и по всему Узбекистану: LMS, короткие курсы, адаптация новичков, обучение с телефона. Практичные статьи Edulab.",
        "blog_title": "Блог о корпоративном обучении",
        "blog_lead": "Коротко и по делу: как компании в Ташкенте и по всему Узбекистану обучают сотрудников, запускают курсы и выбирают LMS.",
        "chips_label": "Рубрики", "chip_all": "Все",
        "banner_title": "Хотите попробовать на своей команде?",
        "banner_text": "Edulab: 7 дней полного доступа с первой минуты, без заявки и звонков.",
    },
    "uz": {
        "root": "uz/",
        "html_lang": "uz",
        "locale": "uz_UZ",
        "date_human": "25-noyabr, 2026",
        "cats": {"corp": "Korporativ taʼlim", "lms": "LMS va platformalar", "onboarding": "Adaptatsiya", "formats": "Oʻqitish formatlari"},
        "skip": "Asosiy mazmunga oʻtish",
        "logo_label": "Edulab — bosh sahifaga",
        "menu_main": "Asosiy menyu", "menu_mobile": "Mobil menyu",
        "menu_open": "Menyuni ochish", "menu_close": "Menyuni yopish",
        "lang_label": "Sayt tili",
        "nav": ["Imkoniyatlar", "Qanday boshlash", "Tariflar", "FAQ", "Blog"],
        "login": "Kirish", "signup": "Bepul boshlash",
        "footer_desc": "Xodimlarni oʻqitish uchun korporativ LMS platforma. Toshkent, Oʻzbekiston.",
        "footer_heads": ["Mahsulot", "Resurslar", "Kontaktlar"],
        "footer_product": ["Imkoniyatlar", "Qanday boshlash", "Tariflar", "Koʻp beriladigan savollar"],
        "footer_resources": ["Blog", "Roʻyxatdan oʻtish", "Kirish"],
        "footer_contacts": ["Savdo boʻlimi", "Toshkent, Oʻzbekiston"],
        "legal": ["Maxfiylik siyosati", "Foydalanish shartlari"],
        "min_read": "{n} daqiqa oʻqish",
        "home": "Bosh sahifa", "blog": "Blog", "crumbs": "Sayt boʻylab navigatsiya",
        "related": "Shuningdek oʻqing",
        "cta_sub": "Telefon raqami orqali roʻyxatdan oʻtish, darhol kirish — ariza va qoʻngʻiroqlarsiz.",
        "blog_seo_title": "Oʻzbekistonda korporativ taʼlim va LMS haqida blog | Edulab",
        "blog_desc": "Toshkent va butun Oʻzbekistonda xodimlarni qanday oʻqitish kerak: LMS, qisqa kurslar, yangi xodimlar adaptatsiyasi, telefondan oʻqish. Edulabning amaliy maqolalari.",
        "blog_title": "Korporativ taʼlim haqida blog",
        "blog_lead": "Qisqa va aniq: Toshkent va butun Oʻzbekistondagi kompaniyalar xodimlarni qanday oʻqitishi, kurslarni ishga tushirishi va LMS tanlashi haqida.",
        "chips_label": "Ruknlar", "chip_all": "Hammasi",
        "banner_title": "Jamoangizda sinab koʻrmoqchimisiz?",
        "banner_text": "Edulab: birinchi daqiqadan 7 kunlik toʻliq kirish, ariza va qoʻngʻiroqlarsiz.",
    },
}

ARTICLES = {"ru": RU_ARTICLES, "uz": UZ_ARTICLES}
BY_SLUG = {lang: {a["slug"]: a for a in items} for lang, items in ARTICLES.items()}


def esc(text):
    return html.escape(text, quote=True)


class Page:
    """Страница: язык и путь от корня сайта. Считает относительные ссылки."""

    def __init__(self, lang, rel):
        self.lang, self.rel, self.L = lang, rel, LANGS[lang]
        self.up = "../" * rel.count("/")

    def asset(self, path):
        return f"{self.up}assets/{path}"

    def home(self, anchor=""):
        return f"{self.up}{self.L['root']}index.html{anchor}"

    def blog(self):
        return f"{self.up}{self.L['root']}blog.html"

    def article(self, slug):
        return f"{self.up}{self.L['root']}blog/{slug}.html"

    def counterpart(self):
        """Та же страница на другом языке."""
        other = "uz" if self.lang == "ru" else "ru"
        name = self.rel[len(self.L["root"]):]          # blog.html или blog/<slug>.html
        if name.startswith("blog/"):
            slug = name[5:-5]
            slug = RU_TO_UZ[slug] if self.lang == "ru" else UZ_TO_RU[slug]
            name = f"blog/{slug}.html"
        return other, f"{self.up}{LANGS[other]['root']}{name}"


def head(pg, title, description, og_type="website", extra=""):
    L = pg.L
    return f"""<!doctype html>
<html lang="{L['html_lang']}">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>{esc(title)}</title>
  <meta name="description" content="{esc(description)}">

  <meta property="og:type" content="{og_type}">
  <meta property="og:locale" content="{L['locale']}">
  <meta property="og:site_name" content="Edulab">
  <meta property="og:title" content="{esc(title)}">
  <meta property="og:description" content="{esc(description)}">
  <!-- TODO: когда появится домен, добавить canonical, hreflang (ru / uz) и og:image с полными адресами -->

  <link rel="icon" href="{pg.asset('img/favicon.svg')}" type="image/svg+xml">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="{FONTS}" rel="stylesheet">
  <link rel="stylesheet" href="{pg.asset('css/styles.css')}?v={VERSION}">
  <script>document.documentElement.classList.add("js");</script>

{extra}</head>
<body>
  <a class="skip-link" href="#main">{L['skip']}</a>
"""


def lang_switch(pg):
    other, href = pg.counterpart()
    links = {pg.lang: f'<a href="#" aria-current="true" lang="{pg.lang}">{pg.lang.upper()}</a>',
             other: f'<a href="{href}" lang="{other}">{other.upper()}</a>'}
    return f"""<div class="lang-switch" aria-label="{pg.L['lang_label']}">
          {links['ru']}
          {links['uz']}
        </div>"""


def nav_links(pg):
    n = pg.L["nav"]
    return f"""<a href="{pg.home('#features')}">{n[0]}</a>
        <a href="{pg.home('#start')}">{n[1]}</a>
        <a href="{pg.home('#pricing')}">{n[2]}</a>
        <a href="{pg.home('#faq')}">{n[3]}</a>
        <a href="{pg.blog()}" aria-current="page">{n[4]}</a>"""


def header(pg):
    """Шапка: полоса на всю ширину."""
    L = pg.L
    return f"""
  <!-- ================= Шапка ================= -->
  <header class="header">
    <div class="header__bar">
      <a class="header__logo" href="{pg.home()}" aria-label="{L['logo_label']}">
        <img src="{pg.asset('img/logo.svg')}" alt="Edulab Corp" width="98" height="28">
      </a>

      <nav class="header__nav" aria-label="{L['menu_main']}">
        {nav_links(pg)}
      </nav>

      <div class="header__actions">
        {lang_switch(pg)}
        <a class="btn btn--ghost btn--sm" href="#login" data-link="login">{L['login']}</a>
        <a class="btn btn--primary btn--sm" href="#signup" data-link="signup">{L['signup']}</a>
      </div>

      <button class="header__burger" type="button" data-label-open="{L['menu_open']}" data-label-close="{L['menu_close']}" aria-expanded="false" aria-controls="mobile-menu" aria-label="{L['menu_open']}">
        <span></span>
      </button>
    </div>
  </header>

  <div class="mobile-menu" id="mobile-menu" hidden>
    <nav class="mobile-menu__nav" aria-label="{L['menu_mobile']}">
      {nav_links(pg)}
    </nav>
    <div class="mobile-menu__actions">
      <a class="btn btn--primary" href="#signup" data-link="signup">
        {L['signup']}
        {ARROW}
      </a>
      <a class="btn btn--ghost" href="#login" data-link="login">{L['login']}</a>
      {lang_switch(pg)}
    </div>
  </div>
"""


def footer(pg):
    L = pg.L
    p, r, c = L["footer_product"], L["footer_resources"], L["footer_contacts"]
    return f"""
  <!-- ================= Подвал ================= -->
  <footer class="footer">
    <div class="container">
      <div class="footer__top">
        <div class="footer__brand">
          <img src="{pg.asset('img/logo.svg')}" alt="Edulab Corp" width="98" height="28">
          <p>{L['footer_desc']}</p>
        </div>

        <div class="footer__cols">
          <div class="footer__col">
            <h3>{L['footer_heads'][0]}</h3>
            <ul>
              <li><a href="{pg.home('#features')}">{p[0]}</a></li>
              <li><a href="{pg.home('#start')}">{p[1]}</a></li>
              <li><a href="{pg.home('#pricing')}">{p[2]}</a></li>
              <li><a href="{pg.home('#faq')}">{p[3]}</a></li>
            </ul>
          </div>
          <div class="footer__col">
            <h3>{L['footer_heads'][1]}</h3>
            <ul>
              <li><a href="{pg.blog()}">{r[0]}</a></li>
              <li><a href="#signup" data-link="signup">{r[1]}</a></li>
              <li><a href="#login" data-link="login">{r[2]}</a></li>
            </ul>
          </div>
          <div class="footer__col">
            <h3>{L['footer_heads'][2]}</h3>
            <ul>
              <li><a href="tel:+998909727214">+998 (90) 972 72 14</a></li>
              <li>{c[0]}</li>
              <li>{c[1]}</li>
            </ul>
          </div>
        </div>
      </div>

      <div class="footer__bottom">
        <p>© <span data-year>2026</span> Edulab</p>
        <div class="footer__legal">
          <a href="#privacy">{L['legal'][0]}</a>
          <a href="#terms">{L['legal'][1]}</a>
        </div>
        {lang_switch(pg)}
      </div>
    </div>
  </footer>

  <script src="{pg.asset('js/main.js')}?v={VERSION}" defer></script>
</body>
</html>
"""


def cover_html(pg, article, eager=False):
    src, cls, alt = article["cover"]
    loading = "" if eager else ' loading="lazy"'
    return f'<div class="cover {cls}"><img src="{pg.asset("img/" + src)}" alt="{esc(alt)}"{loading}></div>'


def card_html(pg, article, featured=False, level="h2"):
    L = pg.L
    cls = "post-card post-card--featured" if featured else "post-card"
    return f"""
          <a class="{cls}" href="{pg.article(article['slug'])}" data-category="{article['cat']}">
            {cover_html(pg, article, eager=featured)}
            <div class="post-card__body">
              <span class="post-card__cat">{L['cats'][article['cat']]}</span>
              <{level} class="post-card__title">{article['card_title']}</{level}>
              <p class="post-card__lead">{article['lead']}</p>
              <span class="post-card__meta">{L['min_read'].format(n=article['minutes'])}</span>
            </div>
          </a>"""


def build_list(lang):
    L = LANGS[lang]
    pg = Page(lang, f"{L['root']}blog.html")
    items = ARTICLES[lang]
    featured = [a for a in items if a.get("featured")]
    rest = [a for a in items if not a.get("featured")]
    cards = [card_html(pg, a, featured=True) for a in featured]
    for i, article in enumerate(rest):
        cards.append(card_html(pg, article))
        if i == len(rest) - 1:   # баннер — последняя ячейка сетки
            cards.append(f"""
          <aside class="posts-banner">
            <div>
              <b>{L['banner_title']}</b>
              <p>{L['banner_text']}</p>
            </div>
            <a class="btn" href="#signup" data-link="signup">{L['signup']}</a>
          </aside>""")

    chips = "\n            ".join(
        [f'<button class="chip" type="button" data-filter="all" aria-pressed="true">{L["chip_all"]}</button>']
        + [f'<button class="chip" type="button" data-filter="{k}" aria-pressed="false">{v}</button>' for k, v in L["cats"].items()]
    )

    page = head(pg, L["blog_seo_title"], L["blog_desc"]) + header(pg)
    page += f"""
  <main id="main">
    <section class="page-head">
      <div class="container">
        <h1 class="page-head__title">{L['blog_title']}</h1>
        <p class="page-head__lead">{L['blog_lead']}</p>
        <div class="chips" role="group" aria-label="{L['chips_label']}">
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
    page += footer(pg)
    out = SITE / pg.rel
    out.parent.mkdir(parents=True, exist_ok=True)
    out.write_text(page, encoding="utf-8")


def build_article(lang, article):
    L = LANGS[lang]
    pg = Page(lang, f"{L['root']}blog/{article['slug']}.html")
    schema = {
        "@context": "https://schema.org",
        "@type": "BlogPosting",
        "headline": article["h1"],
        "description": article["description"],
        "inLanguage": lang,
        "datePublished": DATE_ISO,
        "author": {"@type": "Organization", "name": "Edulab"},
        "publisher": {"@type": "Organization", "name": "Edulab"},
    }
    extra = '  <script type="application/ld+json">' + json.dumps(schema, ensure_ascii=False) + "</script>\n"
    related = "".join(card_html(pg, BY_SLUG[lang][s], level="h3") for s in article["related"])

    page = head(pg, article["seo_title"], article["description"], og_type="article", extra=extra) + header(pg)
    page += f"""
  <main id="main">
    <article class="post">
      <header class="container container--narrow post__header">
        <nav aria-label="{L['crumbs']}">
          <ol class="breadcrumbs">
            <li><a href="{pg.home()}">{L['home']}</a></li>
            <li><a href="{pg.blog()}">{L['blog']}</a></li>
            <li aria-current="page">{article['card_title']}</li>
          </ol>
        </nav>
        <span class="eyebrow post__cat">{L['cats'][article['cat']]}</span>
        <h1 class="post__title">{article['h1']}</h1>
        <p class="post__meta">{L['min_read'].format(n=article['minutes'])} · <time datetime="{DATE_ISO}">{L['date_human']}</time></p>
        <div class="post__cover">{cover_html(pg, article, eager=True)}</div>
      </header>

      <div class="container container--narrow">
        <div class="prose">
{article['body'].strip()}
        </div>

        <aside class="post-cta">
          <b>{article['cta']}</b>
          <p>{L['cta_sub']}</p>
          <a class="btn btn--primary" href="#signup" data-link="signup">{L['signup']} {ARROW}</a>
        </aside>
      </div>
    </article>

    <section class="related" aria-labelledby="related-title">
      <div class="container">
        <h2 class="related__title" id="related-title">{L['related']}</h2>
        <div class="posts">{related}
        </div>
      </div>
    </section>
  </main>
"""
    page += footer(pg)
    out = SITE / pg.rel
    out.parent.mkdir(parents=True, exist_ok=True)
    out.write_text(page, encoding="utf-8")


assert set(RU_TO_UZ) == set(BY_SLUG["ru"]), "у каждой русской статьи должна быть узбекская пара"
for lang in LANGS:
    build_list(lang)
    for a in ARTICLES[lang]:
        build_article(lang, a)
print("OK: ru —", len(RU_ARTICLES), "статей, uz —", len(UZ_ARTICLES), "статей")
