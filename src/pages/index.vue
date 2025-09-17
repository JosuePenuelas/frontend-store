<template>
  <div>Redirigiendo...</div>
</template>

<script setup>
import { useRouter } from 'vue-router';
import { onMounted } from 'vue';

const router = useRouter();
onMounted(() => {
  router.replace('/products');
});
</script>