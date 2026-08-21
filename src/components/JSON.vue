<script setup>
import { computed, ref } from 'vue'
import authors from '../assets/json/authors.json'
import bookstores from '../assets/json/bookstores.json'

const showMessage = ref(true)

const modernAuthors = computed(() => {
  return authors.filter((author) => author.birthYear >= 1900)
})

const allFamousWorks = computed(() => {
  return authors.flatMap((author) => author.famousWorks)
})

const toggleMessage = () => {
  showMessage.value = !showMessage.value
}
</script>

<template>
  <section class="library-page">
    <h1>AWilliams Library</h1>

    <p v-if="showMessage" class="message">Welcome to the library application.</p>
    <p v-else class="message muted">The welcome message is currently hidden.</p>
    <button type="button" @click="toggleMessage">Toggle message</button>

    <h2>Authors</h2>
    <div class="author-grid">
      <article
        v-for="author in authors"
        :key="author.name"
        :title="`View works by ${author.name}`"
        :class="['author-card', { 'author-highlight': author.name === 'George Orwell' }]"
        :style="{ fontWeight: author.name === 'George Orwell' ? '700' : '400' }"
      >
        <h3>{{ author.name }}</h3>
        <p>{{ author.nationality }} · Born {{ author.birthYear }}</p>
        <ul>
          <li v-for="work in author.famousWorks" :key="work">{{ work }}</li>
        </ul>
      </article>
    </div>

    <h2>Modern Authors</h2>
    <p>{{ modernAuthors.map((author) => author.name).join(', ') }}</p>

    <h2>All Famous Works</h2>
    <p>{{ allFamousWorks.join(', ') }}</p>

    <h2>Bookstores</h2>
    <ul>
      <li v-for="store in bookstores" :key="store.name">
        {{ store.name }} — {{ store.location }}
      </li>
    </ul>
  </section>
</template>

<style scoped>
.library-page {
  width: min(960px, calc(100% - 32px));
  margin: 32px auto;
  padding: 28px;
  border-radius: 16px;
  background: white;
  box-shadow: 0 10px 30px rgb(38 50 56 / 10%);
}

h1,
h2 {
  color: #25476a;
}

button {
  padding: 9px 14px;
  border: 0;
  border-radius: 7px;
  background: #275fda;
  color: white;
}

.message {
  color: #275fda;
}

.muted {
  color: #607d8b;
}

.author-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: 16px;
}

.author-card {
  padding: 16px;
  border: 1px solid #dbe3eb;
  border-radius: 10px;
}

.author-highlight {
  border: 2px solid #ff9800;
  background: #fff4d6;
}
</style>

