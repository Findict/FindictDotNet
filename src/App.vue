<script setup lang="ts">
import ProjectCard from './components/ProjectCard.vue'
import { projects } from './data/projects'
</script>

<template>
  <main>
    <header>
      <h1>Findict</h1>
      <p class="muted">A home for all my projects.</p>
    </header>

    <section aria-labelledby="projects-heading">
      <h2 id="projects-heading">Projects</h2>
      <ul class="project-list">
        <li v-for="project in projects" :key="project.url">
          <ProjectCard :project="project" />
        </li>
      </ul>
    </section>
  </main>
</template>
