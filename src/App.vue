<script setup lang="ts">
import {computed, onMounted, ref} from "vue";
import type Ingredient from "./types/Ingredient.ts";

let date: Date;
let timeString = ref('');

const ingredients = ref<Ingredient[]>([]);

async function getDate(): Promise<Date> {
  try {
    const response = await fetch('http://localhost:5000/api/');
    if (!response.ok) {
      throw new Error('Network response was not ok');
    }
    const data = await response.json();
    return new Date(data);
  } catch (error) {
    console.error(error);
  }
  return new Date('1990-01-01T11:11:11');
}

function updateTime(date: Date) {
  date.setTime(date.getTime() + 1000)
  timeString.value = date.toLocaleDateString() + ' - ' + date.toLocaleTimeString();
}

onMounted(async () => {
  date = await getDate();
  updateTime(date);
  setInterval(() => updateTime(date), 1000);

  try {
    const response = await fetch('http://localhost:5000/api/ingredients');
    if (!response.ok) {
      throw new Error('Network response was not ok');
    }
    const json = await response.json();
    ingredients.value = json;
  } catch (error) {
    console.error(error);
  }
});

const screenWidth = ref(window.innerWidth);
const smallScreen = computed(() => screenWidth.value <= 580);

onMounted(() => window.addEventListener('resize', () => {
  screenWidth.value = window.innerWidth;
}));
</script>

<template>
  <header>
    <h1>{{ timeString }}</h1>
  </header>
  <main>
    <div class="ingredients-container">
      <article v-if="ingredients" v-for="(item, index) in ingredients" :key="item.id" :class="{'even': index % 2 == 0}">
        <p class="ingredient-name">{{ index + 1 }}. {{ item.name }}</p>
        <p class="ingredient-data">{{ smallScreen == true ? 'cals' : 'calories' }}:
          {{ String(item.calories.toString()).padEnd(3, ' ') }} </p>
        <p class="ingredient-data">{{ smallScreen == true ? 'prot' : 'protein' }}:
          {{ String(item.protein.toString()).padEnd(3, ' ') }} </p>
        <p class="ingredient-data">carbs: {{ String(item.carbs.toString()).padEnd(3, ' ') }} </p>
        <p class="ingredient-data">fat: {{ String(item.fat.toString()).padEnd(3, ' ') }}</p>
      </article>
    </div>
  </main>
  <footer>

  </footer>
</template>

<style scoped>
article {
  display: flex;
  flex-direction: row;
  justify-content: space-between;
  padding: 0 6px;
}

article p {
  font-family: monospace;
  white-space: pre;
  justify-content: left;
}

article:hover {
  cursor: pointer;
  background-color: #b9cde1;

  p {
    color: black;
  }
}

header {
  display: flex;
  justify-content: center;
  align-items: center;
  height: 72px;
  background: #739bbb;
  position: sticky;
  top: 0;
  left: 0;
  width: 100vw;
}

div {
  display: flex;
  flex-direction: column;
  width: 100%;
  background: #586f85;
}

.even {
  background: #8aadc4;
}

p {
  height: 24px;
  margin: 0;
  text-overflow: inherit;
  overflow: hidden;
  font-size: 11px;
  align-items: center;

  @media (min-width: 580px) {
    font-size: 13px;
  }
}

.ingredient-name {
  display: flex;
  justify-content: left;
  width: 120px;

  @media (min-width: 580px) {
    width: 260px;

  }
}

.ingredient-data {
  display: flex;
}

.ingredients-container {
  overflow-y: auto;
  max-height: 120px;
  max-width: 960px;
  margin: 1rem auto;
  border-radius: 0.5rem;
}
</style>
