import { defineConfig } from 'vitepress'

const guideItems = [
  ['Overview', 'user-guide'],
  ['Problem', 'problem'],
  ['Design of Experiment', 'doe'],
  ['Sensitivity Analysis', 'analysis'],
  ['Optimization', 'optimization'],
  ['Inference', 'inference'],
  ['Calibration', 'calibration'],
  ['Surrogate Model', 'surrogate'],
  ['Examples', 'examples']
]

const guideItemsCn = [
  ['Overview', 'user-guide'],
  ['Problem', 'problem'],
  ['Design of Experiment', 'doe'],
  ['Sensitivity Analysis', 'analysis'],
  ['Optimization', 'optimization'],
  ['Inference', 'inference'],
  ['Calibration', 'calibration'],
  ['Surrogate Model', 'surrogate'],
  ['Examples', 'examples']
]

const apiItems = [
  ['API Overview', 'api-reference'],
  ['Problem API', 'api/problem'],
  ['DOE API', 'api/doe'],
  ['Analysis API', 'api/analysis'],
  ['Optimization API', 'api/optimization'],
  ['Inference API', 'api/inference'],
  ['Calibration API', 'api/calibration'],
  ['Surrogate API', 'api/surrogate']
]

function sidebar(prefix: '/en' | '/cn', guideLabels = guideItems) {
  return [
    {
      text: 'Start',
      items: [
        { text: 'Quick Start', link: `${prefix}/quick-start` },
        { text: 'User Guide', link: `${prefix}/user-guide` }
      ]
    },
    {
      text: 'User Guide',
      items: guideLabels.map(([text, slug]) => ({ text, link: `${prefix}/${slug}` }))
    },
    {
      text: 'API Reference',
      items: apiItems.map(([text, slug]) => ({ text, link: `${prefix}/${slug}` }))
    }
  ]
}

const nav = (prefix: '/en' | '/cn') => [
  { text: 'Quick Start', link: `${prefix}/quick-start` },
  { text: 'User Guide', link: `${prefix}/user-guide` },
  { text: 'Examples', link: `${prefix}/examples` },
  { text: 'API Reference', link: `${prefix}/api-reference` },
  { text: 'Changelog', link: `${prefix}/changelog` },
  { text: 'About Us', link: `${prefix}/about` }
]

export default defineConfig({
  title: 'UQPyL',
  description: 'Uncertainty Quantification, Calibration and Optimization in Python',
  cleanUrls: true,
  lastUpdated: false,
  themeConfig: {
    logo: '/img/logo.png',
    socialLinks: [
      { icon: 'github', link: 'https://github.com/smasky/UQPyL' }
    ],
    search: {
      provider: 'local'
    }
  },
  locales: {
    root: {
      label: 'English',
      lang: 'en',
      link: '/en/',
      themeConfig: {
        nav: nav('/en'),
        sidebar: {
          '/en/': sidebar('/en')
        }
      }
    },
    cn: {
      label: '中文',
      lang: 'zh-CN',
      link: '/cn/',
      themeConfig: {
        nav: nav('/cn'),
        sidebar: {
          '/cn/': sidebar('/cn', guideItemsCn)
        }
      }
    }
  }
})
