$env:UQPYL_DOCS_LANGUAGE = "zh_CN"

Push-Location $PSScriptRoot
sphinx-build -b html -D language=zh_CN source build/html/zh_CN $env:SPHINXOPTS
Pop-Location
