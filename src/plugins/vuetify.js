/**
 * plugins/vuetify.js
 *
 * Framework documentation: https://vuetifyjs.com`
 */

// Styles
import '@mdi/font/css/materialdesignicons.css'
import 'vuetify/styles'

// Composables
import { createVuetify } from 'vuetify'

// 1. Define tu tema personalizado con los colores de tu logo
const littleBeesTheme = {
  dark: false,
  colors: {
    background: '#F7F7F7',    // Un gris muy claro para el fondo de la página
    surface: '#FFFFFF',       // Blanco para las superficies como tarjetas y menús
    primary: '#FDB813',       // El color amarillo/dorado de la abeja para botones y acentos
    'on-primary': '#1D1D1F',  // El color del texto (negro) sobre el color primario para contraste
    secondary: '#424242',     // Un gris oscuro para elementos secundarios
    error: '#B00020',
    info: '#2196F3',
    success: '#4CAF50',
    warning: '#FB8C00',
  }
}

// 2. Exporta la configuración de Vuetify con tu nuevo tema
export default createVuetify({
  theme: {
    defaultTheme: 'littleBeesTheme', // Activa tu tema por defecto
    themes: {
      littleBeesTheme, // Registra tu tema aquí
    },
  },
})