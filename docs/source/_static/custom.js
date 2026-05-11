document.addEventListener("DOMContentLoaded", () => {
  const hero = document.getElementById("hero-to-move");
  const bdContainer = document.querySelector(".bd-container");

  if (hero && bdContainer) {
    document.documentElement.classList.add("is-home");
    bdContainer.parentNode.insertBefore(hero, bdContainer);
  }

  const homeText = {
    en: {
      "home.hero.start": "Get Started",
      "home.hero.modules": "Explore Modules",
      "home.hero.news": "What's New",
      "home.hero.feature.problem": "Define reusable problems for uncertainty quantification, calibration, and optimization workflows",
      "home.hero.feature.methods": "Run design of experiments, sensitivity analysis, and Bayesian inference methods",
      "home.hero.feature.surrogate": "Build surrogate models for expensive simulations and surrogate-assisted optimization",
      "home.hero.feature.benchmark": "Use benchmark problems to test and compare algorithms",
      "home.problem.title": "Problem and Workflow",
      "home.problem.text": "UQPyL starts from a reusable problem definition, then connects sampling, analysis, inference, surrogate modelling, calibration, and optimization around the same interface.",
      "home.problem.once.title": "Define the Problem Once",
      "home.problem.once.chip": "Core Entry",
      "home.problem.once.text": "Describe variables, bounds, objectives, constraints, and evaluation functions before choosing a workflow. Built-in benchmark problems can also be used to test algorithms.",
      "home.tag.variables": "Variables",
      "home.tag.objectives": "Objectives",
      "home.tag.constraints": "Constraints",
      "home.tag.benchmarks": "Benchmarks",
      "home.action.problem": "How to Define Problem",
      "home.action.start": "Get Started",
      "home.workflow.title": "Build Connected Workflows",
      "home.workflow.chip": "Module Map",
      "home.workflow.text": "The same problem object can be used across the six main function modules.",
      "home.problem.step.define.title": "Define a Problem",
      "home.problem.step.define.text": "Wrap variables, bounds, objectives, constraints, or simulations into one shared entry point.",
      "home.problem.step.method.title": "Run a Method",
      "home.problem.step.method.text": "Pass the same problem into DOE, analysis, optimization, inference, calibration, or surrogate modules.",
      "home.problem.step.result.title": "Inspect Results",
      "home.problem.step.result.text": "Read standard result objects or inspect saved runtime records.",
      "home.modules.title": "Six Functional Modules",
      "home.modules.text": "Each module covers one part of the uncertainty quantification, calibration, and optimization workflow.",
      "home.module.doe.title": "Design of Experiment",
      "home.module.doe.text": "Generate samples for model exploration, sensitivity analysis, inference, and surrogate model training.",
      "home.module.surrogate.title": "Surrogate Model",
      "home.module.surrogate.text": "Approximate expensive models and accelerate analysis or optimization workflows.",
      "home.module.analysis.title": "Sensitivity Analysis",
      "home.module.analysis.text": "Quantify how input uncertainties influence outputs and identify important variables.",
      "home.module.inference.title": "Inference",
      "home.module.inference.text": "Estimate uncertain parameters and posterior distributions with Bayesian sampling methods.",
      "home.module.calibration.title": "Calibration",
      "home.module.calibration.text": "Calibrate model parameters and support hydrological or external-model workflows.",
      "home.module.optimization.title": "Optimization",
      "home.module.optimization.text": "Search for optimal decisions with single-objective, multi-objective, and surrogate-assisted algorithms.",
      "home.action.view": "View",
      "home.cases.title": "Application Cases",
      "home.cases.text": "Representative studies across hydrological calibration, surrogate-assisted optimization, and connected uncertainty workflows.",
      "home.case.dongjiang.title": "Dongjiang River Basin",
      "home.case.dongjiang.text": "Hydrological model calibration with sensitivity analysis and uncertainty evaluation.",
      "home.case.sao.title": "Surrogate-Assisted Optimization",
      "home.case.sao.text": "Optimization under expensive simulation settings with adaptive surrogate modelling.",
      "home.case.workflow.title": "Workflow Overview",
      "home.case.workflow.text": "A compact end-to-end view of how problems, modules, and workflows connect in practice.",
      "home.start.title": "Start Here",
      "home.start.text": "Use the homepage as the main documentation gateway.",
      "home.start.getting.title": "Getting Started",
      "home.start.getting.text": "Install UQPyL and run the first workflow.",
      "home.start.guide.title": "User Guide",
      "home.start.guide.text": "Read the core concepts and module-level documentation.",
      "home.start.examples.title": "Examples",
      "home.start.examples.text": "Explore benchmark cases, workflows, and application scenarios.",
      "home.start.api.title": "API Reference",
      "home.start.api.text": "Jump to classes, functions, and developer-oriented interfaces."
    },
    zh: {
      "home.hero.start": "快速开始",
      "home.hero.modules": "探索模块",
      "home.hero.news": "最新动态",
      "home.hero.feature.problem": "定义可复用的问题，支撑不确定性量化、校准与优化流程",
      "home.hero.feature.methods": "运行试验设计、敏感性分析和贝叶斯推断方法",
      "home.hero.feature.surrogate": "为高成本仿真构建代理模型，并支持代理辅助优化",
      "home.hero.feature.benchmark": "使用基准问题测试和比较算法",
      "home.problem.title": "问题与工作流",
      "home.problem.text": "UQPyL 从可复用的问题定义出发，在同一接口下连接采样、分析、推断、代理模型、校准与优化流程。",
      "home.problem.once.title": "先定义问题",
      "home.problem.once.chip": "核心入口",
      "home.problem.once.text": "在选择具体工作流之前，先描述变量、边界、目标、约束和评价函数。内置基准问题也可用于测试算法。",
      "home.tag.variables": "变量",
      "home.tag.objectives": "目标",
      "home.tag.constraints": "约束",
      "home.tag.benchmarks": "基准问题",
      "home.action.problem": "如何定义 Problem",
      "home.action.start": "开始使用",
      "home.workflow.title": "构建连续工作流",
      "home.workflow.chip": "模块地图",
      "home.workflow.text": "同一个 problem 对象可以贯穿六个核心功能模块。",
      "home.problem.step.define.title": "定义问题",
      "home.problem.step.define.text": "把变量、边界、目标、约束或仿真模型封装成统一入口。",
      "home.problem.step.method.title": "选择方法",
      "home.problem.step.method.text": "把同一个 problem 传给采样、分析、优化、推断、校准或代理模型模块。",
      "home.problem.step.result.title": "查看结果",
      "home.problem.step.result.text": "读取标准结果对象，或查看保存下来的运行记录。",
      "home.modules.title": "六大功能模块",
      "home.modules.text": "每个模块负责不确定性量化、校准与优化工作流中的一个核心环节。",
      "home.module.doe.title": "试验设计",
      "home.module.doe.text": "生成用于模型探索、敏感性分析、推断和代理模型训练的样本。",
      "home.module.surrogate.title": "代理模型",
      "home.module.surrogate.text": "近似高成本模型，并加速分析或优化流程。",
      "home.module.analysis.title": "敏感性分析",
      "home.module.analysis.text": "量化输入不确定性对输出的影响，并识别关键变量。",
      "home.module.inference.title": "参数推断",
      "home.module.inference.text": "使用贝叶斯采样方法估计不确定参数和后验分布。",
      "home.module.calibration.title": "模型校准",
      "home.module.calibration.text": "校准模型参数，并支持水文模型或外部模型工作流。",
      "home.module.optimization.title": "优化",
      "home.module.optimization.text": "使用单目标、多目标和代理辅助算法搜索最优决策。",
      "home.action.view": "查看",
      "home.cases.title": "应用案例",
      "home.cases.text": "展示水文校准、代理辅助优化和连续不确定性工作流中的代表性应用。",
      "home.case.dongjiang.title": "东江流域",
      "home.case.dongjiang.text": "结合敏感性分析和不确定性评估的水文模型校准案例。",
      "home.case.sao.title": "代理辅助优化",
      "home.case.sao.text": "在高成本仿真场景中使用自适应代理模型进行优化。",
      "home.case.workflow.title": "工作流概览",
      "home.case.workflow.text": "展示 problem、模块和实际工作流如何连接的紧凑视图。",
      "home.start.title": "从这里开始",
      "home.start.text": "把主页作为进入文档的主入口。",
      "home.start.getting.title": "快速开始",
      "home.start.getting.text": "安装 UQPyL 并运行第一个工作流。",
      "home.start.guide.title": "用户指南",
      "home.start.guide.text": "阅读核心概念和模块级文档。",
      "home.start.examples.title": "示例",
      "home.start.examples.text": "探索基准案例、工作流和应用场景。",
      "home.start.api.title": "API 参考",
      "home.start.api.text": "查看类、函数和面向开发者的接口。"
    }
  };

  const switchers = document.querySelectorAll("[data-language-switcher]");
  const textNodes = document.querySelectorAll("[data-i18n]");
  const navLabels = {
    en: {
      "getting_start.html": "Getting Started",
      "user_guide/index.html": "User Guide",
      "examples/index.html": "Examples",
      "api/index.html": "API",
      "about_us.html": "About Us"
    },
    zh: {
      "getting_start.html": "快速开始",
      "user_guide/index.html": "用户指南",
      "examples/index.html": "示例",
      "api/index.html": "API",
      "about_us.html": "关于我们"
    }
  };
  function currentPageLanguage() {
    return document.documentElement.lang.toLowerCase().startsWith("zh") || isChineseBuildPage()
      ? "zh"
      : "en";
  }

  let currentLanguage = currentPageLanguage();

  function isChineseBuildPage() {
    return window.location.pathname.includes("/zh_CN/");
  }

  function localizedHref(path, language) {
    if (path.startsWith("#") || path.startsWith("http")) {
      return path;
    }

    if (isChineseBuildPage()) {
      return language === "zh" ? path : `../${path}`;
    }

    return language === "zh" ? `zh_CN/${path}` : path;
  }

  function normalizeDocsPath(href) {
    return href
      .replace(/^\.\.\//, "")
      .replace(/^zh_CN\//, "");
  }

  function applyNavigationLanguage(language) {
    document.querySelectorAll(".bd-navbar-elements .nav-link.nav-internal").forEach((link) => {
      const path = normalizeDocsPath(link.getAttribute("href") || "");
      if (navLabels[language][path]) {
        link.textContent = navLabels[language][path];
        link.setAttribute("href", localizedHref(path, language));
      }
    });

    document.querySelectorAll(".sk-landing-body a[href], .hero-actions a[href]").forEach((link) => {
      const href = link.getAttribute("href") || "";
      const path = normalizeDocsPath(href);
      if (path in navLabels.en || path.startsWith("user_guide/")) {
        link.setAttribute("href", localizedHref(path, language));
      }
    });
  }

  function applyHomeLanguage(language) {
    textNodes.forEach((node) => {
      const key = node.dataset.i18n;
      if (homeText[language][key]) {
        node.textContent = homeText[language][key];
      }
    });

    switchers.forEach((switcher) => {
      if (!switcher.querySelector(".uq-language-switcher__option")) {
        switcher.textContent = language === "zh" ? "English" : "中文";
      }
    });

    document.documentElement.lang = language === "zh" ? "zh-CN" : "en";
    applyNavigationLanguage(language);
    currentLanguage = language;
  }

  if (hero && textNodes.length > 0) {
    switchers.forEach((switcher) => {
      switcher.addEventListener("click", (event) => {
        event.preventDefault();
        applyHomeLanguage(currentLanguage === "zh" ? "en" : "zh");
      });
    });
  }
});
