<template>
  <div class="min-h-screen bg-slate-50 text-slate-900">
    <Header />
    <main class="container mx-auto px-4 py-12">
      <Hero />
      <Projects />
      <About />
      <Contact />
    </main>
    <Footer />
  </div>
</template>


<script lang="ts" setup>
import Header from './components/Header.vue'
import Hero from './components/Hero.vue'
import Projects from './components/Projects.vue'
import About from './components/About.vue'
import Contact from './components/Contact.vue'
import Footer from './components/Footer.vue'
</script>


<style scoped>

</style>