@ECHO OFF

pushd %~dp0

set UQPYL_DOCS_LANGUAGE=zh_CN
set SPHINXBUILD=sphinx-build

%SPHINXBUILD% -b html -D language=zh_CN source build\html\zh_CN %SPHINXOPTS% %O%

popd
