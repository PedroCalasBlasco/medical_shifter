import { createApp } from 'vue'
import { createPinia } from 'pinia'

import App from './App.vue'

import { createVuetify } from 'vuetify'
import * as components from 'vuetify/components'
import * as directives from 'vuetify/directives'

import 'vuetify/styles' // Estilos principales de Vuetify
import '@mdi/font/css/materialdesignicons.css' // Iconos MDI (opcional)

import router from './router'

const vuetify = createVuetify({
  components,
  directives,
})

const app = createApp(App)

app.use(createPinia())
app.use(router)
app.use(vuetify)

app.mount('#app')
