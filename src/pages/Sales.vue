<template>
  <v-container>
    <v-card>
      <v-card-title class="d-flex align-center pa-4">
        <v-icon icon="mdi-account-group" class="mr-2"></v-icon>
        Lista de Clientes
        <v-spacer></v-spacer>
        <v-btn color="primary" prepend-icon="mdi-plus">Nuevo Cliente</v-btn>
      </v-card-title>

      <v-divider></v-divider>

      <v-data-table
        :headers="headers"
        :items="clients"
        :loading="loading"
        loading-text="Cargando datos..."
        no-data-text="No se encontraron clientes"
        item-key="id"
      >
        <template v-slot:item.created_at="{ item }">
          <span>{{ new Date(item.created_at).toLocaleString('es-MX') }}</span>
        </template>

        <template v-slot:item.updated_at="{ item }">
          <span>{{ new Date(item.updated_at).toLocaleString('es-MX') }}</span>
        </template>

        <template v-slot:item.actions="{ item }">
          <v-icon-btn icon="mdi-pencil" @click="editItem(item)" color="info" class="mr-2"></v-icon-btn>
          <v-icon-btn icon="mdi-delete" @click="deleteItem(item)" color="error"></v-icon-btn>
        </template>
      </v-data-table>
    </v-card>
  </v-container>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import axios from 'axios';

// 1. Define las columnas de la tabla.
// 'title' es lo que ve el usuario. 'key' es el nombre del campo en los datos.
const headers = [
  { title: 'ID', key: 'id', align: 'start' },
  { title: 'Nombre del Cliente', key: 'client_name' },
  { title: 'Fecha de Creación', key: 'created_at' },
  { title: 'Última Actualización', key: 'updated_at' },
  { title: 'Acciones', key: 'actions', sortable: false, align: 'end' },
];

// 2. Variables reactivas para los datos y el estado de carga.
const clients = ref([]);
const loading = ref(true);

// 3. Obtiene los datos de la API cuando el componente se monta.
onMounted(async () => {
  try {
    // CAMBIA ESTA URL POR LA DE TU API
    const response = await axios.get('http://localhost:3000/sales'); 
    clients.value = response.data;
  } catch (error) {
    console.error("Error al obtener los clientes:", error);
  } finally {
    loading.value = false;
  }
});

// 4. Funciones para los botones de acciones (por ahora solo muestran en consola).
const editItem = (item) => {
  console.log('Editar:', item);
  // Aquí iría la lógica para abrir un modal de edición
};

const deleteItem = (item) => {
  console.log('Eliminar:', item);
  // Aquí iría la lógica para mostrar un diálogo de confirmación y eliminar
};
</script>

<style scoped>
/* Puedes agregar estilos personalizados aquí si lo necesitas */
</style>