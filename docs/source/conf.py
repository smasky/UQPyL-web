import os
import sys
from pathlib import Path

sys.path.insert(0, os.path.abspath("../.."))

# Configuration file for the Sphinx documentation builder.
#
# For the full list of built-in configuration values, see the documentation:
# https://www.sphinx-doc.org/en/master/usage/configuration.html

# -- Project information -----------------------------------------------------
# https://www.sphinx-doc.org/en/master/usage/configuration.html#project-information

project = "UQPyL"
copyright = "2025, wmtsky"
author = "wmtsky"
release = "2.1.5"

# -- General configuration ---------------------------------------------------
# https://www.sphinx-doc.org/en/master/usage/configuration.html#general-configuration
language = os.environ.get("UQPYL_DOCS_LANGUAGE", "en")
html_context = {
    "current_language": language,
}

extensions = [
    "sphinx.ext.autodoc",
    "sphinx.ext.napoleon",
    "sphinx.ext.autosummary",
    "sphinx.ext.viewcode",
    "sphinx_autodoc_typehints",
    "sphinx.ext.mathjax",
    "myst_parser",
    "sphinx.ext.todo",
]


templates_path = ["_templates"]
exclude_patterns = []
locale_dirs = ["../locales"]
gettext_compact = False

source_suffix = {
    ".rst": "restructuredtext",
    ".md": "markdown",
}

# -- Options for HTML output -------------------------------------------------
# https://www.sphinx-doc.org/en/master/usage/configuration.html#options-for-html-output

html_theme = "pydata_sphinx_theme"
html_static_path = ["_static"]
html_favicon = "_static/favicon.png"
html_logo = "_static/logo.png"
html_css_files = ["custom.css"]
html_js_files = ["custom.js"]
html_show_sourcelink = False

html_theme_options = {
    "logo": {
        "text": "",
    },
    "show_nav_level": 2,
    "navigation_depth": 3,
    "navbar_align": "left",
    "navbar_persistent": ["language-switcher.html", "search-button"],
    "navbar_end": ["theme-switcher", "navbar-icon-links"],
    "icon_links": [
        {
            "name": "GitHub",
            "url": "https://github.com/smasky/UQPyL",
            "icon": "fa-brands fa-github",
        },
    ],
    "use_edit_page_button": False,
}

autosummary_generate = True

DOCS_MD_ROOT = Path(__file__).resolve().parents[1] / "docs_md"
ZH_SOURCE_MAP = {
    "getting_start": "quick_start.md",
    "changelog": "changelog.md",
    "user_guide/problem": "problem.md",
    "user_guide/doe": "doe.md",
    "user_guide/analysis": "analysis.md",
    "user_guide/optimization": "optimization.md",
    "user_guide/inference": "inference.md",
    "user_guide/calibration": "calibration.md",
    "user_guide/surrogate": "surrogate.md",
    "examples/index": "examples.md",
    "api/index": "api_reference.md",
    "api/problem": "api/problem.md",
    "api/doe": "api/doe.md",
    "api/analysis": "api/analysis.md",
    "api/optimization": "api/optimization.md",
    "api/inference": "api/inference.md",
    "api/calibration": "api/calibration.md",
    "api/surrogate": "api/surrogate.md",
}


def setup(app):
    app.connect("html-page-context", add_index_css)
    app.connect("source-read", replace_source_for_language)


def replace_source_for_language(app, docname, source):
    if app.config.language != "zh_CN":
        return

    rel_path = ZH_SOURCE_MAP.get(docname)
    if not rel_path:
        return

    zh_path = DOCS_MD_ROOT / "cn" / rel_path
    if zh_path.exists():
        text = zh_path.read_text(encoding="utf-8")
        source[0] = rewrite_zh_links(docname, text)


def rewrite_zh_links(docname, text):
    if docname.startswith("user_guide/"):
        return (
            text.replace("](api/", "](../api/")
            .replace("](examples.md)", "](../examples/index.md)")
        )

    if docname == "api/index":
        text = (
            text.replace("](quick_start.md)", "](../getting_start.md)")
            .replace("](examples.md)", "](../examples/index.md)")
            .replace("](api/", "](")
        )
        return (
            "```{toctree}\n"
            ":hidden:\n"
            ":maxdepth: 1\n\n"
            "problem\n"
            "doe\n"
            "analysis\n"
            "optimization\n"
            "inference\n"
            "calibration\n"
            "surrogate\n"
            "```\n\n"
            + text
        )

    if docname.startswith("api/"):
        return (
            text.replace("](../analysis.md)", "](../user_guide/analysis.md)")
            .replace("](../calibration.md)", "](../user_guide/calibration.md)")
            .replace("](../doe.md)", "](../user_guide/doe.md)")
            .replace("](../inference.md)", "](../user_guide/inference.md)")
            .replace("](../optimization.md)", "](../user_guide/optimization.md)")
            .replace("](../problem.md)", "](../user_guide/problem.md)")
            .replace("](../surrogate.md)", "](../user_guide/surrogate.md)")
            .replace("](analysis.md)", "](../user_guide/analysis.md)")
            .replace("](calibration.md)", "](../user_guide/calibration.md)")
            .replace("](doe.md)", "](../user_guide/doe.md)")
            .replace("](inference.md)", "](../user_guide/inference.md)")
            .replace("](optimization.md)", "](../user_guide/optimization.md)")
            .replace("](problem.md)", "](../user_guide/problem.md)")
            .replace("](surrogate.md)", "](../user_guide/surrogate.md)")
        )

    if docname == "examples/index":
        return (
            text.replace("](optimization.md)", "](../user_guide/optimization.md)")
            .replace("](problem.md)", "](../user_guide/problem.md)")
            .replace("](doe.md)", "](../user_guide/doe.md)")
            .replace("](analysis.md)", "](../user_guide/analysis.md)")
            .replace("](inference.md)", "](../user_guide/inference.md)")
            .replace("](calibration.md)", "](../user_guide/calibration.md)")
            .replace("](surrogate.md)", "](../user_guide/surrogate.md)")
            .replace("](api/", "](../api/")
        )

    return (
        text.replace("](quick_start.md)", "](getting_start.md)")
        .replace("](problem.md)", "](user_guide/problem.md)")
        .replace("](doe.md)", "](user_guide/doe.md)")
        .replace("](analysis.md)", "](user_guide/analysis.md)")
        .replace("](optimization.md)", "](user_guide/optimization.md)")
        .replace("](inference.md)", "](user_guide/inference.md)")
        .replace("](calibration.md)", "](user_guide/calibration.md)")
        .replace("](surrogate.md)", "](user_guide/surrogate.md)")
        .replace("](examples.md)", "](examples/index.md)")
        .replace("](api_reference.md)", "](api/index.md)")
    )


def add_index_css(app, pagename, templatename, context, doctree):
    page_file = "index.html" if pagename == "index" else f"{pagename}.html"
    is_zh = context.get("current_language") == "zh_CN"
    root_prefix = "../" * (pagename.count("/") + (1 if is_zh else 0))

    context["is_zh"] = is_zh
    context["language_label"] = "English" if is_zh else "中文"
    context["language_target"] = (
        f"{root_prefix}{page_file}" if is_zh else f"{root_prefix}zh_CN/{page_file}"
    )

    if pagename == "index":
        app.add_css_file("index.css")

    if (
        pagename.startswith("user_guide/")
        or pagename.startswith("examples/")
        or pagename.startswith("api/")
        or pagename in {"getting_start", "changelog"}
    ):
        app.add_css_file("article.css")

    if pagename == "getting_start":
        app.add_css_file("getting-start.css")
