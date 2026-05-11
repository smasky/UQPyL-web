from __future__ import annotations

import html
import re
from pathlib import Path


ROOT = Path(__file__).resolve().parents[1]
SRC = ROOT / "docs" / "docs_md"
OUT = ROOT / "docs_new"


PAGES = [
    ("index", "User Guide", "User Guide", "user-guide.html", True),
    ("quick_start", "Quick Start", "Tutorial", "quick-start.html", False),
    ("problem", "Problem", "User Guide", "problem.html", True),
    ("doe", "Design of Experiment", "User Guide", "doe.html", True),
    ("analysis", "Sensitivity Analysis", "User Guide", "analysis.html", True),
    ("surrogate", "Surrogate Modeling", "User Guide", "surrogate.html", True),
    ("inference", "Inference", "User Guide", "inference.html", True),
    ("calibration", "Calibration", "User Guide", "calibration.html", True),
    ("optimization", "Optimization", "User Guide", "optimization.html", True),
    ("examples", "Examples", "Examples", "examples.html", False),
    ("api_reference", "API Reference", "API Reference", "api-reference.html", True),
    ("changelog", "Changelog", "Changelog", "changelog.html", False),
]

API_PAGES = [
    ("api/problem", "Problem API", "API Reference", "api-problem.html"),
    ("api/doe", "DOE API", "API Reference", "api-doe.html"),
    ("api/analysis", "Analysis API", "API Reference", "api-analysis.html"),
    ("api/surrogate", "Surrogate API", "API Reference", "api-surrogate.html"),
    ("api/inference", "Inference API", "API Reference", "api-inference.html"),
    ("api/calibration", "Calibration API", "API Reference", "api-calibration.html"),
    ("api/optimization", "Optimization API", "API Reference", "api-optimization.html"),
]


def slugify(text: str) -> str:
    slug = re.sub(r"[^\w\u4e00-\u9fff]+", "-", text.strip().lower(), flags=re.UNICODE)
    slug = slug.strip("-")
    return slug or "section"


def inline_md(text: str, lang: str) -> str:
    text = html.escape(text)
    text = re.sub(r"`([^`]+)`", r"<code>\1</code>", text)

    def link(match: re.Match[str]) -> str:
        label = match.group(1)
        href = match.group(2)
        if href.endswith(".md"):
            href = href.replace(".md", ".html")
            href = href.replace("quick_start.html", "quick-start.html")
            href = href.replace("api_reference.html", "api-reference.html")
            href = href.replace("api/", "api-")
        if lang == "cn" and not href.startswith(("http", "#", "mailto:")):
            href = href.replace(".html", "-cn.html")
        return f'<a href="{html.escape(href)}">{label}</a>'

    text = re.sub(r"\[([^\]]+)\]\(([^)]+)\)", link, text)
    return text


def strip_quick_start_hero(markdown: str) -> tuple[str | None, str | None, str | None, str]:
    match = re.search(r'<div class="uq-article-hero">(?P<body>.*?)</div>\s*</div>', markdown, re.S)
    if not match:
        return None, None, None, markdown
    body = match.group("body")
    kicker = re.search(r'<div class="uq-article-kicker">(.+?)</div>', body, re.S)
    title = re.search(r"<h1>(.+?)</h1>", body, re.S)
    subtitle = re.search(r'<p class="uq-article-subtitle">(.+?)</p>', body, re.S)
    rest = markdown[: match.start()] + markdown[match.end() :]
    return (
        html.unescape(kicker.group(1).strip()) if kicker else None,
        html.unescape(title.group(1).strip()) if title else None,
        html.unescape(subtitle.group(1).strip()) if subtitle else None,
        rest,
    )


def markdown_to_html(markdown: str, lang: str) -> tuple[str, list[tuple[int, str, str]], str, str | None]:
    hero_kicker, hero_title, hero_subtitle, markdown = strip_quick_start_hero(markdown)
    lines = markdown.splitlines()
    out: list[str] = []
    toc: list[tuple[int, str, str]] = []
    title = hero_title or "Untitled"
    first_para: str | None = hero_subtitle
    paragraph: list[str] = []
    in_code = False
    code_lang = ""
    code_lines: list[str] = []
    table_lines: list[str] = []
    list_lines: list[str] = []

    def flush_paragraph() -> None:
        nonlocal first_para
        if not paragraph:
            return
        text = " ".join(part.strip() for part in paragraph).strip()
        if text:
            if first_para is None:
                first_para = re.sub(r"`([^`]+)`", r"\1", text)
            out.append(f"<p>{inline_md(text, lang)}</p>")
        paragraph.clear()

    def flush_list() -> None:
        if not list_lines:
            return
        out.append("<ul>")
        for item in list_lines:
            out.append(f"<li>{inline_md(item, lang)}</li>")
        out.append("</ul>")
        list_lines.clear()

    def flush_table() -> None:
        if not table_lines:
            return
        rows = []
        for row in table_lines:
            cells = [cell.strip() for cell in row.strip().strip("|").split("|")]
            rows.append(cells)
        if len(rows) >= 2 and all(re.fullmatch(r":?-{3,}:?", cell) for cell in rows[1]):
            out.append("<table>")
            out.append("<thead><tr>" + "".join(f"<th>{inline_md(cell, lang)}</th>" for cell in rows[0]) + "</tr></thead>")
            out.append("<tbody>")
            for row in rows[2:]:
                out.append("<tr>" + "".join(f"<td>{inline_md(cell, lang)}</td>" for cell in row) + "</tr>")
            out.append("</tbody></table>")
        table_lines.clear()

    for raw in lines:
        line = raw.rstrip()
        fence = re.match(r"^```(\w+)?\s*$", line)
        if fence:
            if in_code:
                out.append(f'<pre><code class="language-{html.escape(code_lang)}">{html.escape(chr(10).join(code_lines))}</code></pre>')
                in_code = False
                code_lines.clear()
            else:
                flush_paragraph()
                flush_list()
                flush_table()
                in_code = True
                code_lang = fence.group(1) or "text"
            continue
        if in_code:
            code_lines.append(raw)
            continue
        if not line.strip():
            flush_paragraph()
            flush_list()
            flush_table()
            continue
        if line.startswith("# "):
            title = hero_title or line[2:].strip()
            continue
        heading = re.match(r"^(#{2,4})\s+(.+)$", line)
        if heading:
            flush_paragraph()
            flush_list()
            flush_table()
            level = len(heading.group(1))
            text = heading.group(2).strip()
            ident = slugify(text)
            toc.append((level, text, ident))
            out.append(f'<h{level} id="{ident}">{inline_md(text, lang)}</h{level}>')
            continue
        if line.startswith("|"):
            flush_paragraph()
            flush_list()
            table_lines.append(line)
            continue
        bullet = re.match(r"^\s*[-*]\s+(.+)$", line)
        if bullet:
            flush_paragraph()
            flush_table()
            list_lines.append(bullet.group(1))
            continue
        image = re.match(r"!\[([^\]]*)\]\(([^)]+)\)", line)
        if image:
            flush_paragraph()
            flush_list()
            flush_table()
            alt, src = image.groups()
            out.append(f'<figure><img src="{html.escape(src)}" alt="{html.escape(alt)}"></figure>')
            continue
        paragraph.append(line)

    flush_paragraph()
    flush_list()
    flush_table()
    return "\n".join(out), toc, title, first_para


def nav_html(active: str, lang: str) -> str:
    cn = lang == "cn"
    suffix = "-cn" if cn else ""
    items = [
        ("quick-start", "Quick Start", f"quick-start{suffix}.html"),
        ("user-guide", "User Guide", f"user-guide{suffix}.html"),
        ("problem", "Problem", f"problem{suffix}.html"),
        ("doe", "Design of Experiment", f"doe{suffix}.html"),
        ("analysis", "Sensitivity Analysis", f"analysis{suffix}.html"),
        ("surrogate", "Surrogate Model", f"surrogate{suffix}.html"),
        ("inference", "Inference", f"inference{suffix}.html"),
        ("calibration", "Calibration", f"calibration{suffix}.html"),
        ("optimization", "Optimization", f"optimization{suffix}.html"),
    ]
    api_items = [
        ("api-reference", "API Overview", f"api-reference{suffix}.html"),
        ("api-problem", "Problem API", f"api-problem{suffix}.html"),
        ("api-doe", "DOE API", f"api-doe{suffix}.html"),
        ("api-analysis", "Analysis API", f"api-analysis{suffix}.html"),
        ("api-surrogate", "Surrogate API", f"api-surrogate{suffix}.html"),
        ("api-inference", "Inference API", f"api-inference{suffix}.html"),
        ("api-calibration", "Calibration API", f"api-calibration{suffix}.html"),
        ("api-optimization", "Optimization API", f"api-optimization{suffix}.html"),
    ]
    parts = ['<aside class="doc-sidebar">', "<strong>Documentation</strong>"]
    for key, label, href in items:
        cls = ' class="is-active"' if key == active else ""
        parts.append(f'<a{cls} href="{href}">{label}</a>')
    parts.append("<span>API Reference</span>")
    for key, label, href in api_items:
        cls = ' class="is-active"' if key == active else ""
        parts.append(f'<a{cls} href="{href}">{label}</a>')
    parts.append("</aside>")
    return "\n".join(parts)


def top_nav(active: str, lang: str) -> str:
    suffix = "-cn" if lang == "cn" else ""
    entries = [
        ("quick-start", "Quick Start", f"quick-start{suffix}.html"),
        ("user-guide", "User Guide", f"user-guide{suffix}.html"),
        ("examples", "Examples", f"examples{suffix}.html"),
        ("api-reference", "API Reference", f"api-reference{suffix}.html"),
        ("changelog", "Changelog", f"changelog{suffix}.html"),
        ("about", "About Us", "#"),
    ]
    links = []
    for key, label, href in entries:
        cls = ' class="is-active"' if key == active else ""
        links.append(f'        <a{cls} href="{href}">{label}</a>')
    return "\n".join(links)


def language_switch(lang: str, counterpart: str) -> str:
    if lang == "cn":
        return f"""<a class="language-pill" href="{counterpart}" aria-label="Switch language">
        <span>EN</span><span class="is-current">中文</span>
      </a>"""
    return f"""<a class="language-pill" href="{counterpart}" aria-label="Switch language">
        <span class="is-current">EN</span><span>中文</span>
      </a>"""


def page_html(
    *,
    title: str,
    subtitle: str | None,
    kicker: str,
    body: str,
    toc: list[tuple[int, str, str]],
    active: str,
    lang: str,
    with_sidebar: bool,
    date: str,
    read_time: str,
) -> str:
    cn = lang == "cn"
    counterpart = f'{active}.html' if cn else f'{active}-cn.html'
    if active == "quick-start":
        counterpart = "quick-start.html" if cn else "quick-start-cn.html"
    if active == "api-reference":
        counterpart = "api-reference.html" if cn else "api-reference-cn.html"
    top_active = active if active in {"quick-start", "user-guide", "examples", "api-reference", "changelog"} else "user-guide"
    if active.startswith("api-"):
        top_active = "api-reference"
    shell_classes = "article-shell" + ("" if with_sidebar else " no-left")
    left = nav_html(active, lang) if with_sidebar else ""
    toc_items = "\n".join(f'      <a href="#{ident}">{html.escape(text)}</a>' for level, text, ident in toc if level == 2)
    byline = f"UQPyL Team · {date} · {read_time}"
    return f"""<!doctype html>
<html lang="{'zh-CN' if cn else 'en'}">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>{html.escape(title)} - UQPyL</title>
  <link rel="stylesheet" href="styles.css">
  <link rel="stylesheet" href="assets/vendor/prism/prism.min.css">
</head>
<body>
  <header class="site-nav">
    <div class="site-nav__inner">
      <a class="brand" href="index.html"><img src="assets/img/logo.png" alt="UQPyL"></a>
      <nav class="nav-links" id="site-menu">
        <span class="nav-drawer-title">UQPyL Docs</span>
{top_nav(top_active, lang)}
      </nav>
      <div class="nav-actions">
        <a class="github-link" href="https://github.com/smasky/UQPyL" aria-label="GitHub" target="_blank" rel="noreferrer">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 .5A11.5 11.5 0 0 0 8.36 22.9c.58.1.79-.25.79-.56v-2.16c-3.22.7-3.9-1.38-3.9-1.38-.53-1.35-1.3-1.7-1.3-1.7-1.06-.72.08-.71.08-.71 1.17.08 1.79 1.2 1.79 1.2 1.04 1.78 2.73 1.27 3.4.97.1-.75.41-1.27.74-1.56-2.57-.29-5.27-1.28-5.27-5.72 0-1.26.45-2.3 1.2-3.11-.12-.29-.52-1.47.11-3.07 0 0 .98-.31 3.2 1.19a11.1 11.1 0 0 1 5.82 0c2.22-1.5 3.2-1.19 3.2-1.19.63 1.6.23 2.78.11 3.07.75.81 1.2 1.85 1.2 3.11 0 4.45-2.71 5.42-5.29 5.71.42.36.79 1.06.79 2.14v3.18c0 .31.21.67.8.56A11.5 11.5 0 0 0 12 .5Z"/></svg>
        </a>
        {language_switch(lang, counterpart)}
        <button class="menu-toggle" type="button" aria-label="Open navigation" aria-expanded="false" aria-controls="site-menu">
          <span></span>
          <span></span>
          <span></span>
        </button>
      </div>
    </div>
    <button class="nav-backdrop" type="button" aria-label="Close navigation"></button>
  </header>

  <main class="{shell_classes}">
{left}
    <article class="article">
      <span class="kicker">{html.escape(kicker)}</span>
      <h1>{html.escape(title)}</h1>
      <p class="subtitle">{inline_md(subtitle or "", lang)}</p>
      <div class="byline">
        <span class="avatar"></span>
        <span>{html.escape(byline)}</span>
      </div>

{body}
    </article>

    <aside class="toc">
      <strong>On this page</strong>
{toc_items}
    </aside>
  </main>
  <script src="assets/vendor/prism/prism.min.js"></script>
  <script src="assets/vendor/prism/prism-python.min.js"></script>
  <script src="app.js"></script>
</body>
</html>
"""


def build_one(rel: str, title_fallback: str, kicker: str, out_name: str, with_sidebar: bool, lang: str) -> None:
    src = SRC / (("cn/" if lang == "cn" else "") + rel + ".md")
    if not src.exists():
        return
    body, toc, title, subtitle = markdown_to_html(src.read_text(encoding="utf-8"), lang)
    active = out_name.removesuffix(".html").removesuffix("-cn")
    date = "2026年5月10日" if lang == "cn" else "May 10, 2026"
    read_time = "5 分钟阅读" if lang == "cn" else "5 min read"
    html_text = page_html(
        title=title or title_fallback,
        subtitle=subtitle,
        kicker=kicker,
        body=body,
        toc=toc,
        active=active,
        lang=lang,
        with_sidebar=with_sidebar,
        date=date,
        read_time=read_time,
    )
    target = OUT / (out_name if lang == "en" else out_name.replace(".html", "-cn.html"))
    target.write_text(html_text, encoding="utf-8")


def main() -> None:
    OUT.mkdir(exist_ok=True)
    for lang in ("en", "cn"):
        for rel, title, kicker, out_name, with_sidebar in PAGES:
            build_one(rel, title, kicker, out_name, with_sidebar, lang)
        for rel, title, kicker, out_name in API_PAGES:
            build_one(rel, title, kicker, out_name, True, lang)


if __name__ == "__main__":
    main()
