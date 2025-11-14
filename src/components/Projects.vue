<template>
  <section id="projects" class="py-12">
    <h3 class="text-2xl font-semibold mb-6">Projets Récents</h3>
    <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
      <ProjectCard v-for="p in projects" :key="p.id" :project="p" />
    </div>
  </section>
</template>


<script lang="ts" setup>
import { projects } from '../data/projects'
import ProjectCard from './ProjectCard.vue'
</script>