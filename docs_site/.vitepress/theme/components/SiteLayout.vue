<script setup lang="ts">
import { Content, onContentUpdated, useData, useRoute } from 'vitepress'
import { computed, nextTick, onMounted, ref } from 'vue'

const { lang, page, frontmatter } = useData()
const route = useRoute()
const navOpen = ref(false)
const tocItems = ref<{ title: string; link: string }[]>([])

const isCn = computed(() => lang.value === 'zh-CN' || route.path.startsWith('/cn/'))
const prefix = computed(() => (isCn.value ? '/cn' : '/en'))
const isHome = computed(() => route.path === '/' || route.path === '/en/' || route.path === '/cn/')
const noLeft = computed(() => Boolean(frontmatter.value.sidebar === false))
const showDocSidebar = computed(() => !isHome.value && !noLeft.value)

const navItems = computed(() => [
  ['Quick Start', `${prefix.value}/quick-start`],
  ['User Guide', `${prefix.value}/user-guide`],
  ['Examples', `${prefix.value}/examples`],
  ['API Reference', `${prefix.value}/api-reference`],
  ['Changelog', `${prefix.value}/changelog`],
  ['About Us', `${prefix.value}/about`]
])

const guideItems = computed(() => [
  ['Quick Start', `${prefix.value}/quick-start`],
  ['User Guide', `${prefix.value}/user-guide`],
  ['Problem', `${prefix.value}/problem`],
  ['Design of Experiment', `${prefix.value}/doe`],
  ['Sensitivity Analysis', `${prefix.value}/analysis`],
  ['Surrogate Model', `${prefix.value}/surrogate`],
  ['Inference', `${prefix.value}/inference`],
  ['Calibration', `${prefix.value}/calibration`],
  ['Optimization', `${prefix.value}/optimization`]
])

const apiItems = computed(() => [
  ['API Overview', `${prefix.value}/api-reference`],
  ['Problem API', `${prefix.value}/api/problem`],
  ['DOE API', `${prefix.value}/api/doe`],
  ['Analysis API', `${prefix.value}/api/analysis`],
  ['Surrogate API', `${prefix.value}/api/surrogate`],
  ['Inference API', `${prefix.value}/api/inference`],
  ['Calibration API', `${prefix.value}/api/calibration`],
  ['Optimization API', `${prefix.value}/api/optimization`]
])

const articleMeta = computed(() => {
  const path = route.path
  if (path.includes('/quick-start')) {
    return {
      kicker: 'Tutorial',
      title: 'Quick Start',
      subtitle: isCn.value
        ? 'UQPyL 的最短完整路径：定义可复用 problem，运行主要模块，并用同一套工作流查看结果。'
        : 'The shortest complete path through UQPyL: define a reusable problem, run the main modules, and inspect results through the same workflow.'
    }
  }
  if (path.includes('/user-guide')) {
    return {
      kicker: 'User Guide',
      title: isCn.value ? 'UQPyL Documentation' : 'UQPyL Documentation',
      subtitle: isCn.value
        ? 'UQPyL 提供统一的问题协议，以及采样、敏感性分析、优化、推断、校准和代理建模工作流。'
        : 'UQPyL provides a shared problem protocol and a set of uncertainty quantification workflows for sampling, sensitivity analysis, optimization, inference, calibration, and surrogate modeling.'
    }
  }
  return {
    kicker: path.includes('/api/') || path.includes('/api-reference') ? 'API Reference' : 'Documentation',
    title: page.value.title,
    subtitle: page.value.description || ''
  }
})

const switchHref = computed(() => {
  const path = route.path
  if (isCn.value) return path.replace(/^\/cn\//, '/en/')
  if (path === '/') return '/cn/'
  return path.replace(/^\/en\//, '/cn/')
})

function isActive(link: string) {
  return route.path === link || route.path.startsWith(`${link}/`)
}

function closeNav() {
  navOpen.value = false
}

function copyText(text: string) {
  if (navigator.clipboard?.writeText) return navigator.clipboard.writeText(text)
  const textarea = document.createElement('textarea')
  textarea.value = text
  textarea.setAttribute('readonly', '')
  textarea.style.position = 'fixed'
  textarea.style.left = '-9999px'
  document.body.appendChild(textarea)
  textarea.select()
  document.execCommand('copy')
  textarea.remove()
  return Promise.resolve()
}

function enhanceCodeBlocks() {
  document.querySelectorAll('.article pre').forEach((pre) => {
    if (pre.querySelector('.code-copy')) return
    const button = document.createElement('button')
    button.type = 'button'
    button.className = 'code-copy'
    button.textContent = 'Copy'
    button.addEventListener('click', async () => {
      const code = pre.querySelector('code')
      if (!code) return
      await copyText(code.textContent || '')
      button.textContent = 'Copied'
      window.setTimeout(() => {
        button.textContent = 'Copy'
      }, 1200)
    })
    pre.appendChild(button)
  })
}

function collectToc() {
  if (typeof document === 'undefined') return
  tocItems.value = Array.from(document.querySelectorAll<HTMLElement>('.article-content h2[id]')).map((heading) => ({
    title: heading.textContent?.replace(/\u200b/g, '').trim() || '',
    link: `#${heading.id}`
  })).filter((item) => item.title)
}

onMounted(() => {
  enhanceCodeBlocks()
  collectToc()
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') closeNav()
  })
})

onContentUpdated(() => {
  closeNav()
  nextTick(() => {
    enhanceCodeBlocks()
    collectToc()
  })
})
</script>

<template>
  <div :class="{ 'nav-open': navOpen }">
    <header class="site-nav">
      <div class="site-nav__inner">
        <a class="brand" :href="`${prefix}/`" @click="closeNav"><img src="/img/logo.png" alt="UQPyL"></a>
        <nav id="site-menu" class="nav-links">
          <span class="nav-drawer-title">UQPyL Docs</span>
          <a
            v-for="[text, link] in navItems"
            :key="link"
            :class="{ 'is-active': isActive(link) }"
            :href="link"
            @click="closeNav"
          >{{ text }}</a>
        </nav>
        <div class="nav-actions">
          <a class="github-link" href="https://github.com/smasky/UQPyL" aria-label="GitHub" target="_blank" rel="noreferrer">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 .5A11.5 11.5 0 0 0 8.36 22.9c.58.1.79-.25.79-.56v-2.16c-3.22.7-3.9-1.38-3.9-1.38-.53-1.35-1.3-1.7-1.3-1.7-1.06-.72.08-.71.08-.71 1.17.08 1.79 1.2 1.79 1.2 1.04 1.78 2.73 1.27 3.4.97.1-.75.41-1.27.74-1.56-2.57-.29-5.27-1.28-5.27-5.72 0-1.26.45-2.3 1.2-3.11-.12-.29-.52-1.47.11-3.07 0 0 .98-.31 3.2 1.19a11.1 11.1 0 0 1 5.82 0c2.22-1.5 3.2-1.19 3.2-1.19.63 1.6.23 2.78.11 3.07.75.81 1.2 1.85 1.2 3.11 0 4.45-2.71 5.42-5.29 5.71.42.36.79 1.06.79 2.14v3.18c0 .31.21.67.8.56A11.5 11.5 0 0 0 12 .5Z"/></svg>
          </a>
          <a class="language-pill" :href="switchHref" aria-label="Switch language">
            <span :class="{ 'is-current': !isCn }">EN</span><span :class="{ 'is-current': isCn }">中文</span>
          </a>
          <button class="menu-toggle" type="button" aria-label="Open navigation" :aria-expanded="navOpen" aria-controls="site-menu" @click="navOpen = !navOpen">
            <span></span><span></span><span></span>
          </button>
        </div>
      </div>
      <button class="nav-backdrop" type="button" aria-label="Close navigation" @click="closeNav"></button>
    </header>

    <Content v-if="isHome" />

    <main v-else class="article-shell" :class="{ 'no-left': noLeft }">
      <aside v-if="showDocSidebar" class="doc-sidebar">
        <strong>Documentation</strong>
        <a v-for="[text, link] in guideItems" :key="link" :class="{ 'is-active': isActive(link) }" :href="link">{{ text }}</a>
        <span>API Reference</span>
        <a v-for="[text, link] in apiItems" :key="link" :class="{ 'is-active': isActive(link) }" :href="link">{{ text }}</a>
      </aside>

      <article class="article">
        <span class="kicker">{{ articleMeta.kicker }}</span>
        <h1>{{ articleMeta.title }}</h1>
        <p v-if="articleMeta.subtitle" class="subtitle">{{ articleMeta.subtitle }}</p>
        <div class="byline">
          <span class="avatar"></span>
          <span>UQPyL Team · May 10, 2026 · 5 min read</span>
        </div>
        <div class="article-content">
          <Content />
        </div>
      </article>

      <aside class="toc">
        <strong>On this page</strong>
        <a v-for="item in tocItems" :key="item.link" :href="item.link">{{ item.title }}</a>
      </aside>
    </main>
  </div>
</template>
