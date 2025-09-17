<template>
  <v-container class="fill-height">
    <v-row justify="center" align="center">
      <v-col cols="12" sm="8" md="6" lg="4">
        
        <v-card class="elevation-12" rounded="lg">
          <v-card-text class="pa-8 text-center">
            
            <v-img
              src="https://storage.googleapis.com/gweb-cloud-media/images/image_505f85.png"
              alt="Logo de Little Bee's Candle Co."
              max-width="200"
              class="mx-auto mb-6"
            ></v-img>

            <h1 class="text-h5 font-weight-bold mb-2">
              Bienvenida de Nuevo
            </h1>
            <p class="text-medium-emphasis mb-6">
              Ingresa tus datos para acceder a tu cuenta.
            </p>

            <v-form @submit.prevent="handleLogin">
              <v-text-field
                v-model="email"
                label="Correo Electrónico"
                variant="outlined"
                class="mb-4"
                density="comfortable"
              ></v-text-field>

              <v-text-field
                v-model="password"
                label="Contraseña"
                variant="outlined"
                type="password"
                density="comfortable"
              ></v-text-field>

              <v-btn
                type="submit"
                color="primary"
                size="large"
                block
                class="mt-4"
              >
                Iniciar Sesión
              </v-btn>
            </v-form>

            <div class="mt-6">
              <a href="#" class="text-decoration-none text-grey-darken-1 font-weight-medium">
                ¿Olvidaste tu contraseña?
              </a>
            </div>

          </v-card-text>
        </v-card>
        
      </v-col>
    </v-row>
  </v-container>
</template>

<script setup>
import { ref } from 'vue'

const email = ref('')
const password = ref('')

const handleLogin = () => {
  // Aquí iría tu lógica para iniciar sesión
  console.log('Iniciando sesión con:', email.value, password.value)
}
</script>

<style scoped>
/* Puedes añadir estilos específicos aquí si es necesario */
a {
  transition: color 0.2s ease-in-out;
}
a:hover {
  color: var(--v-theme-primary) !important;
}
</style>