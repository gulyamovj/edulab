"""Собирает site-v1/index.html: шапка и первый экран из шаблона,
блоки 1.1–13 и подвал — из tools/main/blocks_source.html (единый источник текстов).

По пути добавляет то, что нужно новому дизайну:
- метки разделов («■ Тарифы») над заголовками;
- стрелку в квадрате у основных кнопок;
- градиентные «плитки» под экранами продукта;
- класс .reveal для плавного появления при прокрутке.

Запуск из папки edulab: python3 tools/main/build_index.py
"""
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]          # папка edulab
SRC = Path(__file__).with_name("blocks_source.html")
OUT = ROOT / "site-v1" / "index.html"   # первая версия сайта (архив); основной сайт теперь edulab/site
TEMPLATE = Path(__file__).with_name("index_template.html")

ARROW = ('<span class="btn__arrow" aria-hidden="true"><svg viewBox="0 0 20 20" fill="none" stroke="currentColor" '
         'stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 10h12M11 5l5 5-5 5"/></svg></span>')

# Метки разделов: id секции → подпись
LABELS = {
    "about": "Платформа",
    "start": "Запуск",
    "roles": "Роли",
    "communication": "Общение",
    "app": "Приложение",
    "features": "Возможности",
    "pricing": "Тарифы",
    "faq": "Вопросы",
    "experts": "Эксперты",
}

# Элементы, которые плавно появляются при прокрутке
REVEAL = {
    "section__head", "card", "panel", "feature-card",
    "plan", "pricing__note", "cta", "faq__list", "faq__aside",
    "clients__marquee", "steps__footer", "tile--stack", "tile--phones", "feature", "role-card",
}

src = SRC.read_text(encoding="utf-8")
sections = src[src.index("    <!-- ================= Блок 1.1"):src.index("  </main>")]
footer = src[src.index("  <!-- ================= Подвал"):src.index("</footer>") + len("</footer>")]

# 1. Кнопки: основные получают стрелку, вторичные становятся «призрачными»
sections = re.sub(
    r'<a class="btn btn--primary(?: btn--lg)?"([^>]*)>([^<]+)</a>',
    lambda m: f'<a class="btn btn--primary"{m.group(1)}>\n              {m.group(2).strip()}\n              {ARROW}\n            </a>',
    sections,
)
sections = sections.replace("btn btn--secondary", "btn btn--ghost")

# 2. Экраны во вкладках ролей — на градиентной плитке
sections = re.sub(
    r'(<div class="window window--screen">.*?</div>\s*<img[^>]*>\s*</div>)',
    r'<div class="tile tile--role">\1</div>',
    sections,
    flags=re.S,
)
sections = sections.replace('<div class="device-stack">', '<div class="device-stack tile tile--stack">')
sections = sections.replace('<div class="split__visual phones">', '<div class="split__visual phones tile tile--phones">')

# 3. Метки разделов перед первым заголовком секции
for sec_id, text in LABELS.items():
    pattern = rf'(id="{re.escape(sec_id)}"[^>]*>.*?)(<h2 class="section__title")'
    sections, n = re.subn(pattern, rf'\1<span class="label">{text}</span>\n          \2', sections, count=1, flags=re.S)
    assert n == 1, f"не нашёл заголовок секции {sec_id}"

# 4. Плавное появление
def add_reveal(m):
    classes = m.group(1).split()
    if any(c in REVEAL for c in classes) and "reveal" not in classes:
        classes.append("reveal")
    return f'class="{" ".join(classes)}"'

sections = re.sub(r'class="([^"]+)"', add_reveal, sections)

page = TEMPLATE.read_text(encoding="utf-8").replace("{SECTIONS}", sections.rstrip()).replace("{FOOTER}", footer)
OUT.write_text(page, encoding="utf-8")
print("OK:", OUT.relative_to(ROOT), "—", page.count('class="label'), "меток,", page.count(" reveal"), "элементов с появлением")
