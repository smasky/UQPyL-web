import HomePage from './components/HomePage.vue'
import SiteLayout from './components/SiteLayout.vue'
import './custom.css'

export default {
  Layout: SiteLayout,
  enhanceApp({ app }) {
    app.component('HomePage', HomePage)
  }
}
