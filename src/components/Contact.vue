<template>
  <section id="contact" class="py-12 bg-gray-500/20">
    <h3 class="text-2xl font-semibold mb-4">Contactez Moi !</h3>
    <form @submit.prevent="onSubmit" class="max-w-xl">
      <label class="block mb-2">Email
        <input v-model="email" type="email" class="w-full p-2 border rounded" required />
      </label>
      <label class="block mb-2">Message
        <textarea v-model="message" class="w-full p-2 border rounded" rows="4" required></textarea>
      </label>
      <button type="submit" class="px-4 py-2 rounded border">Envoyer</button>
    </form>
  </section>
</template>


<script lang="ts" setup>
import { ref } from 'vue'
const email = ref('')
const message = ref('')
function onSubmit() {
  alert(`Merci ! Message envoyé de ${email.value}`)
  email.value = ''
  message.value = ''
}
</script>