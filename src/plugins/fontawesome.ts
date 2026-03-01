import type { App } from 'vue'
import { library } from '@fortawesome/fontawesome-svg-core'
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome'
import { faCaretDown, faMagnifyingGlass } from '@fortawesome/free-solid-svg-icons'

library.add(faMagnifyingGlass, faCaretDown)

export default function setupFontAwesome(app: App<Element>) {
  app.component('font-awesome-icon', FontAwesomeIcon)
}
