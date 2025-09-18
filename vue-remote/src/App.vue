<template>
  <div class="container">
    <Counter />
  </div>
</template>

<script lang="ts">
  import Counter from './Counter.vue';

  export default {
    name: 'App',
    components: {
      Counter
    }
  };
</script>
