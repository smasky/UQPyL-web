async function copyText(text) {
  if (navigator.clipboard?.writeText) {
    await navigator.clipboard.writeText(text);
    return;
  }
  const textarea = document.createElement('textarea');
  textarea.value = text;
  textarea.setAttribute('readonly', '');
  textarea.style.position = 'fixed';
  textarea.style.left = '-9999px';
  document.body.appendChild(textarea);
  textarea.select();
  document.execCommand('copy');
  textarea.remove();
}

document.querySelectorAll('.article pre').forEach((pre) => {
  if (pre.querySelector('.code-copy')) return;
  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'code-copy';
  button.textContent = 'Copy';
  button.addEventListener('click', async () => {
    const code = pre.querySelector('code');
    if (!code) return;
    await copyText(code.textContent);
    button.textContent = 'Copied';
    setTimeout(() => {
      button.textContent = 'Copy';
    }, 1200);
  });
  pre.appendChild(button);
});

const menuToggle = document.querySelector('.menu-toggle');
const navBackdrop = document.querySelector('.nav-backdrop');
const navLinks = document.querySelectorAll('.nav-links a');

function setNavOpen(isOpen) {
  document.body.classList.toggle('nav-open', isOpen);
  menuToggle?.setAttribute('aria-expanded', String(isOpen));
}

menuToggle?.addEventListener('click', () => {
  setNavOpen(!document.body.classList.contains('nav-open'));
});

navBackdrop?.addEventListener('click', () => {
  setNavOpen(false);
});

navLinks.forEach((link) => {
  link.addEventListener('click', () => {
    setNavOpen(false);
  });
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') {
    setNavOpen(false);
  }
});

const homeTranslations = {
  en: {
    'nav.quick': 'Quick Start',
    'nav.guide': 'User Guide',
    'nav.examples': 'Examples',
    'nav.api': 'API Reference',
    'nav.changelog': 'Changelog',
    'nav.about': 'About Us',
    'hero.subtitle': 'Uncertainty Quantification, Calibration and Optimization in Python',
    'hero.start': 'Get Started',
    'hero.modules': 'Explore Modules',
    'hero.news': "What's New",
    'hero.feature1': 'Define reusable problems for uncertainty quantification, calibration, and optimization workflows',
    'hero.feature2': 'Run design of experiments, sensitivity analysis, and Bayesian inference methods',
    'hero.feature3': 'Build surrogate models for expensive simulations and surrogate-assisted optimization',
    'hero.feature4': 'Use benchmark problems to test and compare algorithms',
    'workflow.title': 'Problem and Workflow',
    'workflow.text': 'UQPyL starts from a reusable problem definition, then connects sampling, analysis, inference, surrogate modelling, calibration, and optimization around the same interface.',
    'workflow.label': 'Problem First',
    'workflow.step1.title': 'Define a Problem',
    'workflow.step1.text': 'Wrap variables, bounds, objectives, constraints, or simulations into one shared entry point.',
    'workflow.step2.title': 'Run a Method',
    'workflow.step2.text': 'Pass the same problem into DOE, analysis, optimization, inference, calibration, or surrogate modules.',
    'workflow.step3.title': 'Inspect Results',
    'workflow.step3.text': 'Read standard result objects or inspect saved runtime records.',
    'workflow.problem': 'How to Define Problem',
    'workflow.start': 'Get Started',
    'workflow.map': 'Module Map',
    'modules.title': 'Six Functional Modules',
    'modules.text': 'Each module covers one part of the uncertainty quantification, calibration, and optimization workflow.',
    'module.doe.text': 'Generate samples for model exploration, sensitivity analysis, inference, and surrogate model training.',
    'module.surrogate.text': 'Approximate expensive models and accelerate analysis or optimization workflows.',
    'module.analysis.text': 'Quantify how input uncertainties influence outputs and identify important variables.',
    'module.inference.text': 'Estimate uncertain parameters and posterior distributions with Bayesian sampling methods.',
    'module.calibration.text': 'Calibrate model parameters and support hydrological or external-model workflows.',
    'module.optimization.text': 'Search for optimal decisions with single-objective, multi-objective, and surrogate-assisted algorithms.',
    'action.view': 'View',
    'cases.title': 'Application Cases',
    'cases.text': 'Representative studies across hydrological calibration, surrogate-assisted optimization, and connected uncertainty workflows.',
    'case.dongjiang.title': 'Dongjiang River Basin',
    'case.dongjiang.text': 'Hydrological model calibration with sensitivity analysis and uncertainty evaluation.',
    'case.sao.title': 'Surrogate-Assisted Optimization',
    'case.sao.text': 'Optimization under expensive simulation settings with adaptive surrogate modelling.',
    'case.workflow.title': 'Workflow Overview',
    'case.workflow.text': 'A compact end-to-end view of how problems, modules, and workflows connect in practice.',
    'start.title': 'Start Here',
    'start.text': 'Use the homepage as the main documentation gateway.',
    'start.quick.title': 'Getting Started',
    'start.quick.text': 'Install UQPyL and run the first workflow.',
    'start.guide.title': 'User Guide',
    'start.guide.text': 'Read the core concepts and module-level documentation.',
    'start.examples.title': 'Examples',
    'start.examples.text': 'Explore benchmark cases, workflows, and application scenarios.',
    'start.api.title': 'API Reference',
    'start.api.text': 'Jump to classes, functions, and developer-oriented interfaces.',
  },
  cn: {
    'nav.quick': 'Quick Start',
    'nav.guide': 'User Guide',
    'nav.examples': 'Examples',
    'nav.api': 'API Reference',
    'nav.changelog': 'Changelog',
    'nav.about': 'About Us',
    'hero.subtitle': 'Python 中的不确定性量化、校准与优化工具',
    'hero.start': '快速开始',
    'hero.modules': '浏览模块',
    'hero.news': '更新记录',
    'hero.feature1': '用统一的 Problem / ModelProblem 定义不确定性量化、校准与优化任务',
    'hero.feature2': '运行试验设计、敏感性分析、贝叶斯推断等方法',
    'hero.feature3': '为高成本仿真构建代理模型，并支持代理辅助优化',
    'hero.feature4': '使用基准问题测试和比较算法表现',
    'workflow.title': 'Problem and Workflow',
    'workflow.text': 'UQPyL 从可复用的问题定义开始，把采样、分析、推断、代理建模、校准和优化连接到同一套接口上。',
    'workflow.label': 'Problem First',
    'workflow.step1.title': '定义 Problem',
    'workflow.step1.text': '把变量、边界、目标、约束或仿真模型封装成统一入口。',
    'workflow.step2.title': '运行方法',
    'workflow.step2.text': '把同一个 problem 传给 DOE、分析、优化、推断、校准或代理模型模块。',
    'workflow.step3.title': '查看结果',
    'workflow.step3.text': '读取标准结果对象，或查看保存下来的运行记录。',
    'workflow.problem': '如何定义 Problem',
    'workflow.start': '快速开始',
    'workflow.map': '模块地图',
    'modules.title': '六大功能模块',
    'modules.text': '每个模块负责不确定性量化、校准与优化工作流中的一个核心环节。',
    'module.doe.text': '生成用于模型探索、敏感性分析、推断和代理模型训练的样本。',
    'module.surrogate.text': '近似高成本模型，并加速分析或优化流程。',
    'module.analysis.text': '量化输入不确定性对输出的影响，并识别关键变量。',
    'module.inference.text': '使用贝叶斯采样方法估计不确定参数和后验分布。',
    'module.calibration.text': '校准模型参数，并支持水文模型或外部模型工作流。',
    'module.optimization.text': '使用单目标、多目标和代理辅助算法搜索最优决策。',
    'action.view': '查看',
    'cases.title': '应用案例',
    'cases.text': '覆盖水文校准、代理辅助优化和完整不确定性工作流的代表性案例。',
    'case.dongjiang.title': '东江流域',
    'case.dongjiang.text': '结合敏感性分析和不确定性评价的水文模型校准案例。',
    'case.sao.title': '代理辅助优化',
    'case.sao.text': '在高成本仿真场景下，结合自适应代理建模进行优化。',
    'case.workflow.title': '工作流概览',
    'case.workflow.text': '展示 problem、模块和实际工作流如何连接的端到端视图。',
    'start.title': '从这里开始',
    'start.text': '把首页作为进入 UQPyL 文档的主入口。',
    'start.quick.title': '快速开始',
    'start.quick.text': '安装 UQPyL 并跑通第一个工作流。',
    'start.guide.title': '用户指南',
    'start.guide.text': '阅读核心概念和模块级文档。',
    'start.examples.title': '示例',
    'start.examples.text': '浏览基准问题、工作流和应用场景。',
    'start.api.title': 'API 参考',
    'start.api.text': '查看类、函数和开发者接口。',
  },
};

const homeHrefMap = {
  en: {
    'quick-start.html': 'quick-start.html',
    'user-guide.html': 'user-guide.html',
    'problem.html': 'problem.html',
    'examples.html': 'examples.html',
    'api-reference.html': 'api-reference.html',
    'changelog.html': 'changelog.html',
    'doe.html': 'doe.html',
    'surrogate.html': 'surrogate.html',
    'analysis.html': 'analysis.html',
    'inference.html': 'inference.html',
    'calibration.html': 'calibration.html',
    'optimization.html': 'optimization.html',
  },
  cn: {
    'quick-start.html': 'quick-start-cn.html',
    'user-guide.html': 'user-guide-cn.html',
    'problem.html': 'problem-cn.html',
    'examples.html': 'examples-cn.html',
    'api-reference.html': 'api-reference-cn.html',
    'changelog.html': 'changelog-cn.html',
    'doe.html': 'doe-cn.html',
    'surrogate.html': 'surrogate-cn.html',
    'analysis.html': 'analysis-cn.html',
    'inference.html': 'inference-cn.html',
    'calibration.html': 'calibration-cn.html',
    'optimization.html': 'optimization-cn.html',
  },
};

function applyHomeLanguage(lang) {
  const dict = homeTranslations[lang];
  if (!dict) return;
  document.body.dataset.lang = lang;
  document.documentElement.lang = lang === 'cn' ? 'zh-CN' : 'en';

  document.querySelectorAll('[data-i18n]').forEach((node) => {
    const value = dict[node.dataset.i18n];
    if (value) node.textContent = value;
  });

  document.querySelectorAll('a[href]').forEach((link) => {
    const original = link.dataset.homeHref || link.getAttribute('href');
    link.dataset.homeHref = original;
    if (homeHrefMap[lang][original]) {
      link.setAttribute('href', homeHrefMap[lang][original]);
    }
  });

  const pill = document.querySelector('[data-home-lang-switch]');
  pill?.querySelectorAll('span').forEach((span) => span.classList.remove('is-current'));
  const current = pill?.querySelector(lang === 'cn' ? 'span:last-child' : 'span:first-child');
  current?.classList.add('is-current');
}

document.querySelector('[data-home-lang-switch]')?.addEventListener('click', (event) => {
  event.preventDefault();
  const next = document.body.dataset.lang === 'cn' ? 'en' : 'cn';
  applyHomeLanguage(next);
});
