<template>
  <article class="p-6 bg-white rounded-lg shadow-sm">
    <h4 class="text-lg font-bold">{{ project.title }}</h4>
    <p class="mt-2">{{ project.description }}</p>
    <div class="mt-4 flex flex-wrap gap-2 text-sm">
      <span v-for="t in project.tech" :key="t" class="px-2 py-1 border rounded">{{ t }}</span>
    </div>
    <div class="mt-4">
      <a v-if="project.link" :href="project.link" target="_blank" class="underline text-blue-500 hover:text-blue-800">Voir</a>
    </div>
  </article>
</template>


<script lang="ts" setup>
import type { Project } from '../data/projects'
const props = defineProps<{project: Project }>()
</script>