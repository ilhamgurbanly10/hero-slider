<script setup lang="ts">
import type { Props } from './types';

const { title, description } = defineProps<Props>();

</script>

<template>
    <div class="content-area">
        <div class="content-title-container"><h1 class="content-title"> {{ title }}</h1></div>
        <div class="content-desc-container"><p class="content-desc">{{ description }}</p></div>
    </div>
</template>

<style scoped>
    @import "./style.css";
</style>