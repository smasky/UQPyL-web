# UQPyL 主页内容清单

结论：主页只负责三件事：说明 UQPyL 是什么、证明它能解决什么问题、把用户导向正确文档入口。长教程、完整 API、详细案例不要堆在主页。

## 主页内容结构

| 区块 | 必须内容 | 目的 | 落点 |
|---|---|---|---|
| Hero | 项目名、英文全称、一句话定位、两个主按钮 | 让用户 5 秒内知道 UQPyL 是什么 | `Getting Started`、GitHub 或 Release |
| Core Value | 3-4 个核心能力点 | 说明为什么用 UQPyL | User Guide 对应章节 |
| Problem and Workflow | Problem 统一入口、工作流图、模块连接关系 | 建立项目的核心逻辑 | `user_guide/problem.html`、`user_guide/intro.html` |
| Modules | DoE、Problem、Analysis、Optimization、Surrogate、Inference 或 Benchmark | 展示功能范围 | 各模块文档页 |
| Application Cases | 2-3 个真实应用案例 | 证明项目不是只有算法列表 | Examples 或案例页 |
| Start Here | 入门、用户指南、案例、API 四个入口 | 降低用户找文档成本 | `getting_start.html`、`user_guide/index.html`、`examples/index.html`、`api/index.html` |
| Footer | 版权、GitHub、引用、联系、致谢 | 补充项目信任信息 | About Us、GitHub |

## Hero 需要的实际内容

| 内容 | 建议写法 |
|---|---|
| 项目名 | `UQPyL` |
| 全称 | `Uncertainty Quantification and Optimization in Python` |
| 一句话定位 | `A Python toolkit for defining problems, running uncertainty analysis, building surrogate models, and solving optimization workflows.` |
| 主按钮 1 | `Getting Started`，链接到 `getting_start.html` |
| 主按钮 2 | 优先用 `GitHub`；如果没有 release 页面，不要放 `Release Highlights` |
| 能力短句 | `Unified problem definition`、`Sensitivity analysis and DoE`、`Surrogate-assisted optimization`、`Benchmark problems and practical cases` |

## Core Value 需要的实际内容

| 能力 | 主页短文案 | 对应文档 |
|---|---|---|
| 统一问题定义 | Define variables, objectives, constraints, and evaluation logic once, then reuse the same problem across workflows. | `user_guide/problem.html` |
| 不确定性分析 | Use sampling and sensitivity analysis methods to understand how inputs affect model outputs. | `user_guide/analysis.html`、`user_guide/doe.html` |
| 优化 | Run single-objective and multi-objective optimization algorithms on user-defined or benchmark problems. | `user_guide/optimization.html` |
| 代理模型 | Build surrogate models to reduce expensive model evaluations and support downstream workflows. | `user_guide/surrogate.html` |
| 结果记录 | Track running history and save results for later inspection. | Optimization / Analysis 文档中结果部分 |

## Modules 区块需要确认

当前主页写的是六个模块，但文档里还没有单独的 `Inference` 页面。

| 模块 | 当前文档状态 | 建议 |
|---|---|---|
| DoE | 已有 `user_guide/doe.rst` | 保留 |
| Problem / Benchmark | 已有 `user_guide/problem.rst` | 保留，放在核心位置 |
| Analysis | 已有 `user_guide/analysis.rst` | 保留 |
| Optimization | 已有 `user_guide/optimization.rst` | 保留 |
| Surrogate | 已有 `user_guide/surrogate.rst` | 保留 |
| Inference | 缺少 `user_guide/inference.rst` | 二选一：补页面，或从主页移除 |
| Benchmark | 内容在 `problem.rst` 中 | 可作为 Problem 的一部分，不必单独成模块 |

推荐：如果短期不写 Inference 文档，主页先不要把 Inference 当独立模块展示。

## Application Cases 需要的实际内容

| 案例 | 主页应展示 | 需要补的落点 |
|---|---|---|
| Dongjiang River Basin | Hydrological model calibration with sensitivity analysis and uncertainty evaluation. | `examples/dongjiang.html` 或 Examples 中对应章节 |
| Surrogate-Assisted Optimization | Expensive simulation optimization using adaptive surrogate models. | `examples/surrogate_optimization.html` |
| Workflow Overview | End-to-end workflow from problem definition to analysis, surrogate modeling, and optimization. | `user_guide/intro.html` 或 Examples 总览 |

要求：每个案例都应该能点击到真实页面。没有落点的案例不要只做展示卡片。

## Start Here 入口内容

| 入口 | 页面必须回答的问题 |
|---|---|
| Getting Started | 如何安装？如何定义第一个 Problem？如何跑一次算法？ |
| User Guide | UQPyL 有哪些模块？各模块怎么连接？ |
| Examples | 有哪些可复现案例？用户应该从哪个案例开始？ |
| API Reference | 类、函数、参数在哪里查？ |

## 首页不应该放的内容

| 不放什么 | 原因 | 应该放哪里 |
|---|---|---|
| 大段安装教程 | 首页会变重 | `getting_start.rst` |
| 完整代码教程 | 首页不可扫描 | `examples/` 或模块页 |
| API 参数表 | 首页不是查接口的地方 | `api/` |
| 空链接按钮 | 会降低可信度 | 先删除或补页面 |
| 没有文档支撑的模块 | 用户点进去会断 | 先补文档再上首页 |

## 当前最需要修补的内容缺口

| 问题 | 修补方案 |
|---|---|
| `Release Highlights` 链接当前无页面 | 改成 GitHub，或新增 `release-notes.rst` |
| `Inference` 模块无独立文档 | 补 `user_guide/inference.rst`，或从主页移除 |
| `examples/index.rst` 还是 todo | 补案例列表，至少对应主页三个案例 |
| `api/index.rst` 还是 todo | 配置 autosummary/autodoc 或先写 API 导航 |
| `about_us.rst` 还是 todo | 补团队、引用、联系、贡献入口 |

## 推荐主页最终顺序

1. Hero
2. Core Value
3. Problem and Workflow
4. Modules
5. Application Cases
6. Start Here
7. Footer

这个顺序的逻辑是：先告诉用户是什么，再告诉用户能做什么，再解释项目内部逻辑，最后给出可点击入口。
