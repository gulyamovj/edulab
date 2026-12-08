"""Блог третьего варианта сайта Edulab (edulab/site-v3), только русский язык.

Тексты статей не копируются: список ARTICLES берётся из tools/build_blog.py, подписи блога
(рубрики, дата, баннер) — из tools/build_site_blog.py, как у текущего сайта. Шапка и подвал берутся
с главной site-v3/index.html, поэтому меню везде одинаковое. Файлы в tools/ скрипт не меняет.

Собирает: site-v3/blog.html и site-v3/blog/<slug>.html.
Запуск из папки edulab:  python3 -I tools-v3/build_blog_v3.py
"""
import html
import json
import re
from pathlib import Path

HERE = Path(__file__).resolve().parent
EDULAB = HERE.parent
TOOLS = EDULAB / "tools"
SITE = EDULAB / "site-v3"
BLOG_CSS_VERSION = "1"   # поднимать при изменении css/blog.css

# статьи: литерал ARTICLES из генератора текущего сайта
_src = (TOOLS / "build_blog.py").read_text(encoding="utf-8")
_ns = {}
exec(_src[_src.index("ARTICLES = ["):_src.index("BY_SLUG =")], _ns)
ARTICLES = _ns["ARTICLES"]
BY_SLUG = {a["slug"]: a for a in ARTICLES}

# подписи блога и дата: из генератора текущего сайта
_bs = (TOOLS / "build_site_blog.py").read_text(encoding="utf-8")
_i = _bs.index("LANGS = {")
_ns2 = {}
exec(_bs[_i:_bs.index("\n}\n", _i) + 2], _ns2)
L = _ns2["LANGS"]["ru"]
DATE_ISO = re.search(r'DATE_ISO = "([^"]+)"', _bs).group(1)

esc = html.escape
INDEX = (SITE / "index.html").read_text(encoding="utf-8")
STYLE_V = re.search(r'css/style\.css\?v=(\d+)', INDEX).group(1)
MAIN_V = re.search(r'js/main\.js\?v=(\d+)', INDEX).group(1)

# картинки в site-v3/img названы иначе, чем на текущем сайте
IMG = {
    "screen-learner-hero.jpg": ("learner-home.jpg", 1440, 950),
    "app-main.jpg": ("app-home.jpg", 780, 3158),
    "screen-workspace.png": ("workspace-form.png", 852, 1124),
    "screen-org-settings.jpg": ("org-settings.jpg", 1440, 1343),
    "screen-course-audience.jpg": ("course-audience.jpg", 1440, 1000),
    "app-downloads.png": ("app-downloads.png", 780, 1704),
}
TONES = ["a", "b", "c"]
ARROW = '<svg class="btn__arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>'


def site_part(tag, root):
    """Шапка или подвал с главной: якоря ведут на главную, «Блог» — на страницу блога."""
    part = re.search(rf"<{tag}\b.*?</{tag}>", INDEX, flags=re.S).group(0)
    keep = {"#signup", "#login", "#privacy", "#terms"}

    def fix(m):
        href = m.group(1)
        if href == "#top":
            return f'href="{root}index.html"'
        if href.startswith("#") and href not in keep:
            if href == "#blog":
                return f'href="{root}blog.html"'
            return f'href="{root}index.html{href}"'
        if href == "blog.html":
            return f'href="{root}blog.html"'
        return m.group(0)

    part = re.sub(r'href="([^"]*)"', fix, part)
    part = part.replace('aria-label="Edulab Corp, в начало страницы"', 'aria-label="Edulab Corp, на главную"')
    if tag == "header":
        part = part.replace(f'<a href="{root}blog.html">Блог</a>', f'<a href="{root}blog.html" aria-current="page">Блог</a>', 1)
    return part


def head(root, title, desc, og_type, ld):
    return f"""<!doctype html>
<html lang="ru">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{esc(title)}</title>
<meta name="description" content="{esc(desc)}">
<meta property="og:type" content="{og_type}">
<meta property="og:locale" content="ru_RU">
<meta property="og:site_name" content="Edulab">
<meta property="og:title" content="{esc(title)}">
<meta property="og:description" content="{esc(desc)}">
<!-- TODO: когда появится домен, добавить canonical и og:image с полными адресами -->
<meta name="theme-color" content="#0473E3">
<link rel="icon" href="{root}img/favicon.svg" type="image/svg+xml">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap">
<link rel="stylesheet" href="{root}css/style.css?v={STYLE_V}">
<link rel="stylesheet" href="{root}css/blog.css?v={BLOG_CSS_VERSION}">
<script>
  // ?shot — статичный режим для скриншотов: всё сразу в финальном состоянии
  if (!/[?&]shot\\b/.test(location.search)) document.documentElement.classList.add('js');
</script>
<script type="module" src="{root}js/main.js?v={MAIN_V}"></script>
<script type="application/ld+json">{json.dumps(ld, ensure_ascii=False)}</script>
</head>"""


def hero_bg():
    return '<div class="hero__bg" aria-hidden="true"><i></i><i></i><i></i><span class="hero__grid"></span></div>'


def cover(root, a, tone, big=False):
    """Обложка: настоящий экран продукта или телефон на светлом градиенте."""
    src, cls, alt = a["cover"]
    name, w, h = IMG[src]
    kind = "phone" if "phone" in cls else ("card" if "card" in cls else "screen")
    lazy = "" if big else ' loading="lazy"'
    alt_attr = esc(alt) if big else ""
    img = f'<img src="{root}img/{name}" width="{w}" height="{h}"{lazy} alt="{alt_attr}">'
    inner = f'<span class="post__phone">{img}</span>' if kind == "phone" else f'<span class="post__shot{" post__shot--card" if kind == "card" else ""}">{img}</span>'
    return f'<span class="post__cover post__cover--{tone}">{inner}</span>'


def card(root, a, i, level="span"):
    d = f' style="--d:{(i % 3) * 0.08:.2f}s"' if i % 3 else ""
    title = f'<{level} class="post__title">{esc(a["card_title"])}</{level}>'
    return f"""<a class="post" href="{root}blog/{a['slug']}.html" data-cat="{a['cat']}" data-reveal{d}>
        {cover(root, a, TONES[ARTICLES.index(a) % 3])}
        <span class="post__meta"><span class="post__tag">{esc(L['cats'][a['cat']])}</span><span>{a['minutes']} мин</span></span>
        {title}
        <span class="post__lead">{esc(a['lead'])}</span>
      </a>"""


def cta_band(title, text, button):
    return f"""<section class="cta" aria-labelledby="cta-h">
  <div class="cta__bg" aria-hidden="true"><i></i><i></i><i></i></div>
  <div class="wrap cta__inner" data-reveal>
    <span class="pill pill--glass"><i></i>7 дней бесплатно</span>
    <h2 id="cta-h">{esc(title)}</h2>
    <p>{esc(text)}</p>
    <a class="btn btn--dark" href="#signup" data-link="signup"><span>{esc(button)}</span>{ARROW}</a>
    <p class="cta__sub">Остались вопросы? Отдел продаж: <a href="tel:+998909727214">+998 (90) 972 72 14</a></p>
  </div>
</section>"""


def blog_index():
    root = ""
    chips = [f'<button class="chip" type="button" data-filter="all" aria-pressed="true">{esc(L["chip_all"])}</button>']
    for key, name in L["cats"].items():
        if any(a["cat"] == key for a in ARTICLES):
            chips.append(f'<button class="chip" type="button" data-filter="{key}" aria-pressed="false">{esc(name)}</button>')
    cards = "\n      ".join(card(root, a, i, level="h2") for i, a in enumerate(ARTICLES))
    ld = {"@context": "https://schema.org", "@type": "Blog", "name": L["blog_title"], "description": L["blog_desc"],
          "inLanguage": "ru", "publisher": {"@type": "Organization", "name": "Edulab"}}
    return f"""{head(root, L['blog_seo_title'], L['blog_desc'], 'website', ld)}
<body>
<a class="skip" href="#main">Перейти к содержанию</a>
{site_part('header', root)}

<main id="main">
<section class="page-hero" aria-labelledby="blog-h">
  {hero_bg()}
  <div class="wrap page-hero__inner">
    <span class="pill pill--glass" data-enter><i></i>Блог</span>
    <h1 id="blog-h" data-enter style="--d:.08s">{esc(L['blog_title'])}</h1>
    <p class="page-hero__lead" data-enter style="--d:.16s">{esc(L['blog_lead'])}</p>
    <div class="chips" role="group" aria-label="{esc(L['chips_label'])}" data-enter style="--d:.24s">
      {''.join(chips)}
    </div>
  </div>
</section>

<section class="blog-list" aria-label="Статьи">
  <div class="wrap">
    <div class="posts" data-posts>
      {cards}
    </div>
    <p class="posts-empty" data-posts-empty hidden>В этой рубрике пока нет статей.</p>
  </div>
</section>

{cta_band(L['banner_title'], L['banner_text'], 'Начать бесплатно: 7 дней')}
</main>

{site_part('footer', root)}
</body>
</html>
"""


def article_page(a):
    root = "../"
    tone = TONES[ARTICLES.index(a) % 3]
    related = "\n      ".join(card(root, BY_SLUG[s], i, level="h3") for i, s in enumerate(a["related"]) if s in BY_SLUG)
    body = a["body"]   # ссылки в статьях относительные: соседние статьи и ../index.html#pricing
    body = re.sub(r"<table", '<div class="table-wrap"><table', body).replace("</table>", "</table></div>") if "table-wrap" not in body else body
    ld = {"@context": "https://schema.org", "@type": "BlogPosting", "headline": a["card_title"], "description": a["description"],
          "inLanguage": "ru", "datePublished": DATE_ISO, "author": {"@type": "Organization", "name": "Edulab"},
          "publisher": {"@type": "Organization", "name": "Edulab"}}
    return f"""{head(root, a['seo_title'], a['description'], 'article', ld)}
<body>
<div class="read-progress" aria-hidden="true"><i data-read-progress></i></div>
<a class="skip" href="#main">Перейти к содержанию</a>
{site_part('header', root)}

<main id="main">
<article>
  <header class="page-hero page-hero--post">
    {hero_bg()}
    <div class="wrap post-wrap">
      <nav class="crumbs" aria-label="{esc(L['crumbs'])}" data-enter><a href="{root}index.html">{esc(L['home'])}</a><span aria-hidden="true">/</span><a href="{root}blog.html">{esc(L['blog'])}</a></nav>
      <span class="pill pill--glass" data-enter style="--d:.05s"><i></i>{esc(L['cats'][a['cat']])}</span>
      <h1 data-enter style="--d:.1s">{esc(a['h1'])}</h1>
      <p class="post-lead" data-enter style="--d:.15s">{esc(a['lead'])}</p>
      <p class="post-meta" data-enter style="--d:.2s"><time datetime="{DATE_ISO}">{esc(L['date_human'])}</time><span aria-hidden="true">·</span><span>{L['min_read'].format(n=a['minutes'])}</span></p>
    </div>
  </header>

  <div class="wrap post-wrap post-wrap--wide">
    <div class="post-cover" data-enter style="--d:.25s">{cover(root, a, tone, big=True)}</div>
  </div>

  <div class="wrap post-wrap">
    <div class="prose">
{body}
    </div>
    <aside class="post-cta" data-reveal>
      <div class="post-cta__glow" aria-hidden="true"><i></i><i></i></div>
      <p class="post-cta__title">{esc(a['cta'])}</p>
      <p class="post-cta__sub">{esc(L['cta_sub'])}</p>
      <a class="btn btn--white" href="#signup" data-link="signup"><span>Начать бесплатно</span>{ARROW}</a>
    </aside>
  </div>
</article>

<section class="section section--soft related" aria-labelledby="related-h">
  <div class="wrap">
    <div class="head" data-reveal>
      <span class="pill"><i></i>Блог</span>
      <h2 id="related-h">{esc(L['related'])}</h2>
    </div>
    <div class="posts">
      {related}
    </div>
    <div class="center" data-reveal><a class="btn btn--outline" href="{root}blog.html"><span>Все статьи</span>{ARROW}</a></div>
  </div>
</section>
</main>

{site_part('footer', root)}
</body>
</html>
"""


def main():
    (SITE / "blog").mkdir(exist_ok=True)
    (SITE / "blog.html").write_text(blog_index(), encoding="utf-8")
    for a in ARTICLES:
        (SITE / "blog" / f"{a['slug']}.html").write_text(article_page(a), encoding="utf-8")
    print(f"site-v3: blog.html и {len(ARTICLES)} статей в blog/ (style v{STYLE_V}, main v{MAIN_V}, blog v{BLOG_CSS_VERSION})")


if __name__ == "__main__":
    main()
