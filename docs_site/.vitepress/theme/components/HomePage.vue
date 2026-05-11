<script setup lang="ts">
import { computed } from 'vue'
import { useData } from 'vitepress'

const { lang } = useData()
const isCn = computed(() => lang.value === 'zh-CN')
const prefix = computed(() => (isCn.value ? '/cn' : '/en'))

const t = computed(() => ({
  subtitle: isCn.value
    ? 'Python 中的不确定性量化、校准与优化工具'
    : 'Uncertainty Quantification, Calibration and Optimization in Python',
  start: isCn.value ? '快速开始' : 'Get Started',
  modules: isCn.value ? '浏览模块' : 'Explore Modules',
  news: isCn.value ? '更新记录' : "What's New",
  features: isCn.value
    ? [
        '用统一的 Problem / ModelProblem 定义不确定性量化、校准与优化任务',
        '运行试验设计、敏感性分析、贝叶斯推断等方法',
        '为高成本仿真构建代理模型，并支持代理辅助优化',
        '使用基准问题测试和比较算法表现'
      ]
    : [
        'Define reusable problems for uncertainty quantification, calibration, and optimization workflows',
        'Run design of experiments, sensitivity analysis, and Bayesian inference methods',
        'Build surrogate models for expensive simulations and surrogate-assisted optimization',
        'Use benchmark problems to test and compare algorithms'
      ],
  workflowText: isCn.value
    ? 'UQPyL 从可复用的问题定义开始，把采样、分析、推断、代理建模、校准和优化连接到同一套接口上。'
    : 'UQPyL starts from a reusable problem definition, then connects sampling, analysis, inference, surrogate modelling, calibration, and optimization around the same interface.',
  define: isCn.value ? '定义 Problem' : 'Define a Problem',
  defineText: isCn.value
    ? '把变量、边界、目标、约束或仿真模型封装成统一入口。'
    : 'Wrap variables, bounds, objectives, constraints, or simulations into one shared entry point.',
  run: isCn.value ? '运行方法' : 'Run a Method',
  runText: isCn.value
    ? '把同一个 problem 传给 DOE、分析、优化、推断、校准或代理模型模块。'
    : 'Pass the same problem into DOE, analysis, optimization, inference, calibration, or surrogate modules.',
  inspect: isCn.value ? '查看结果' : 'Inspect Results',
  inspectText: isCn.value
    ? '读取标准结果对象，或查看保存下来的运行记录。'
    : 'Read standard result objects or inspect saved runtime records.',
  howProblem: isCn.value ? '如何定义 Problem' : 'How to Define Problem',
  modulesTitle: isCn.value ? '六大功能模块' : 'Six Functional Modules',
  modulesText: isCn.value
    ? '每个模块负责不确定性量化、校准与优化工作流中的一个核心环节。'
    : 'Each module covers one part of the uncertainty quantification, calibration, and optimization workflow.',
  view: isCn.value ? '查看' : 'View',
  casesTitle: isCn.value ? '应用案例' : 'Application Cases',
  casesText: isCn.value
    ? '覆盖水文校准、代理辅助优化和完整不确定性工作流的代表性案例。'
    : 'Representative studies across hydrological calibration, surrogate-assisted optimization, and connected uncertainty workflows.',
  startHere: isCn.value ? '从这里开始' : 'Start Here',
  startText: isCn.value ? '把首页作为进入 UQPyL 文档的主入口。' : 'Use the homepage as the main documentation gateway.'
}))

const modules = computed(() => [
  ['Design of Experiment', 'doe', 'Generate samples for model exploration, sensitivity analysis, inference, and surrogate model training.', ['LHS', 'Sobol', 'Saltelli']],
  ['Surrogate Model', 'surrogate', 'Approximate expensive models and accelerate analysis or optimization workflows.', ['Kriging', 'GP', 'RBF']],
  ['Sensitivity Analysis', 'analysis', 'Quantify how input uncertainties influence outputs and identify important variables.', ['Sobol', 'FAST', 'Morris']],
  ['Inference', 'inference', 'Estimate uncertain parameters and posterior distributions with Bayesian sampling methods.', ['MH', 'DEMC', 'DREAM-ZS']],
  ['Calibration', 'calibration', 'Calibrate model parameters and support hydrological or external-model workflows.', ['GLUE', 'SUFI2', 'IES']],
  ['Optimization', 'optimization', 'Search for optimal decisions with single-objective, multi-objective, and surrogate-assisted algorithms.', ['SCE-UA', 'NSGA-II', 'ASMO']]
])

const cases = computed(() => [
  ['Dongjiang River Basin', 'Hydrological model calibration with sensitivity analysis and uncertainty evaluation.', '/img/pic/background_dongjiang.jpg'],
  ['Surrogate-Assisted Optimization', 'Optimization under expensive simulation settings with adaptive surrogate modelling.', '/img/pic/opWithSurrogate.svg'],
  ['Workflow Overview', 'A compact end-to-end view of how problems, modules, and workflows connect in practice.', '/img/pic/workflows.svg']
])
</script>

<template>
  <section class="legacy-hero">
    <div class="legacy-hero__inner">
      <div class="legacy-hero__text">
        <h1>UQPyL</h1>
        <p>{{ t.subtitle }}</p>
        <div class="legacy-hero__actions">
          <a class="legacy-btn legacy-btn-primary" :href="`${prefix}/quick-start`">{{ t.start }}</a>
          <a class="legacy-btn legacy-btn-secondary" :href="`${prefix}/user-guide`">{{ t.modules }}</a>
          <a class="legacy-btn legacy-btn-secondary" :href="`${prefix}/changelog`">{{ t.news }}</a>
        </div>
      </div>
      <div class="legacy-hero__features">
        <ul><li v-for="item in t.features" :key="item">{{ item }}</li></ul>
      </div>
    </div>
  </section>

  <main class="home-page">
    <section class="section">
      <div class="section-head">
        <h2>Problem and Workflow</h2>
        <p>{{ t.workflowText }}</p>
      </div>
      <div class="workflow-lab">
        <div class="workflow-panel">
          <span class="panel-label">Problem First</span>
          <ol class="steps">
            <li class="step"><span class="step-index">01</span><div><h3>{{ t.define }}</h3><p>{{ t.defineText }}</p><span class="chip">Problem/ModelProblem</span></div></li>
            <li class="step"><span class="step-index">02</span><div><h3>{{ t.run }}</h3><p>{{ t.runText }}</p><span class="chip">DOE/Analysis/Optimization/Inference/Calibration/Surrogate</span></div></li>
            <li class="step"><span class="step-index">03</span><div><h3>{{ t.inspect }}</h3><p>{{ t.inspectText }}</p><span class="chip">verbose/log/save</span></div></li>
          </ol>
          <div class="actions">
            <a class="btn btn-primary" :href="`${prefix}/problem`">{{ t.howProblem }}</a>
            <a class="btn btn-light" :href="`${prefix}/quick-start`">{{ t.start }}</a>
          </div>
        </div>
        <div class="architecture-panel">
          <span class="panel-label">Module Map</span>
          <img src="/img/architecture.png" alt="UQPyL architecture map">
        </div>
      </div>
    </section>

    <section class="section">
      <div class="section-head">
        <h2>{{ t.modulesTitle }}</h2>
        <p>{{ t.modulesText }}</p>
      </div>
      <div class="home-card-grid">
        <article v-for="(item, index) in modules" :key="item[1]" class="module-card">
          <div class="module-card__head"><h3>{{ item[0] }}</h3><span>{{ String(index + 1).padStart(2, '0') }}</span></div>
          <p>{{ item[2] }}</p>
          <div class="module-card__media"><img :src="`/img/${item[1]}.png`" :alt="item[0]"></div>
          <div class="tag-row"><span v-for="tag in item[3]" :key="tag" class="tag">{{ tag }}</span></div>
          <a class="btn btn-primary module-card__button" :href="`${prefix}/${item[1]}`">{{ t.view }}</a>
        </article>
      </div>
    </section>

    <section class="section">
      <div class="section-head">
        <h2>{{ t.casesTitle }}</h2>
        <p>{{ t.casesText }}</p>
      </div>
      <div class="home-card-grid">
        <article v-for="item in cases" :key="item[0]" class="module-card case-card">
          <h3>{{ item[0] }}</h3>
          <p>{{ item[1] }}</p>
          <div class="module-card__media"><img :src="item[2]" :alt="item[0]"></div>
        </article>
      </div>
    </section>

    <section class="section">
      <div class="section-head">
        <h2>{{ t.startHere }}</h2>
        <p>{{ t.startText }}</p>
      </div>
      <div class="start-grid">
        <a class="start-card" :href="`${prefix}/quick-start`"><strong>Getting Started</strong><p>{{ t.start }}</p></a>
        <a class="start-card" :href="`${prefix}/user-guide`"><strong>User Guide</strong><p>{{ t.modules }}</p></a>
        <a class="start-card" :href="`${prefix}/examples`"><strong>Examples</strong><p>Workflows and cases.</p></a>
        <a class="start-card" :href="`${prefix}/api-reference`"><strong>API Reference</strong><p>Classes and functions.</p></a>
      </div>
    </section>
  </main>

  <footer class="site-footer"><span>Copyright © UQPyL Team</span></footer>
</template>
