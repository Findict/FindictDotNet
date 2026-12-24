<script setup lang="ts">
import { computed } from 'vue'
import type { Project } from '@/data/projects'

const props = defineProps<{ project: Project }>()
const host = computed(() => new URL(props.project.url).host)
</script>

<template>
  <a class="project-card" :href="project.url">
    <h3>{{ project.name }}</h3>
    <p>{{ project.description }}</p>
    <span class="project-host">{{ host }}</span>
  </a>
</template>
