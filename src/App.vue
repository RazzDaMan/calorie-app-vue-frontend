<script setup lang="ts">
import {computed, onMounted, ref} from "vue";
import type Ingredient from "./types/Ingredient.ts";
import IngredientListEntry from "./components/IngredientListEntry.vue";
import SelectedIngredient from "./components/SelectedIngredient.vue";

let date: Date;
let timeString = ref('');
const chosenIngredients = ref<Ingredient[]>([]);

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

function addIngredient(ingredient: Ingredient) {
  chosenIngredients.value.push(ingredient);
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
    <section class="ingredients-container">

      <IngredientListEntry
          v-for="(item, index) in ingredients.filter(i => !chosenIngredients.includes(i))"
          :key="item.id"
          v-if="ingredients"
          @click="addIngredient(item)"
          :ingredient="item" :index="index" :small="smallScreen"/>
    </section>
    <div class="lower-section">
      <section class="selected-ingredients">
        <div class="selection-header">
          <h4>Selected Ingredients</h4>
          <Selected-Ingredient v-for="(ingredient, index) in chosenIngredients"
                               :ingredient="ingredient"
                               :grams="100"
                               :even="index % 2 == 0"/>
        </div>
      </section>
      <section class="daily-consumption">
        <div class="consumption-header">
          <h4>Today's Intake</h4>
        </div>
      </section>
    </div>
    <section>

    </section>
  </main>
  <footer>

  </footer>
</template>

<style scoped>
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

h4 {
  margin: 0;
  padding: 0;
}

.selection-header {
  background: #739bbb;
}

.consumption-header {
  background: #586f85;
}

.lower-section {
  display: flex;
  flex-direction: row;
  width: calc(100vw - 10px);
  max-width: 960px;
  height: 24rem;
  margin: 0 auto;
  border-radius: 0.5rem;
  overflow: hidden;
}

.selected-ingredients {
  width: calc(100% * (3 / 8));
  min-width: 250px;
  height: 100%;
  background: red;
}

.daily-consumption {
  width: calc(100% * (5 / 8));
  height: 100%;
  background: green;
}

.ingredients-container {
  display: flex;
  flex-direction: column;
  background: #586f85;
  overflow-y: auto;
  height: 150px;
  width: calc(100% - 10px);
  margin: 1rem auto;
  border-radius: 0.5rem;

  @media (min-width: 970px) {
    max-width: 960px;
  }
}
</style>
