# Documentation i18n

This directory stores translation files for the Sphinx documentation.

## Build flow

1. Extract messages:

   ```powershell
   .\make.bat gettext
   ```

2. Put Chinese translations under:

   ```text
   locales/zh_CN/LC_MESSAGES/
   ```

3. Build the Chinese site:

   ```powershell
   .\build-zh.bat
   ```

The Chinese HTML output is generated at:

```text
build/html/zh_CN/
```

## Homepage note

Most regular `.rst` pages can use Sphinx gettext and `.po` files.
The homepage body currently contains raw HTML in `source/index.rst`, so gettext does not extract the visible card text automatically.

For a fully bilingual homepage, move the homepage HTML into a Jinja template or template partials, then switch text with `is_zh`.
