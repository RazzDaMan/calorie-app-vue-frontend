<script setup lang="ts">
import type Ingredient from "../types/Ingredient.ts";

const props = defineProps<{
  ingredient: Ingredient,
  grams: number,
  even: boolean
}>();
</script>

<template>
  <article :class="even ? '' : 'even'">
    <div class="info">
      <p class="ingredient-name">{{ ingredient.name || 'Ingredient' }}</p>
      <div class="ingredient-info">
        <p class="ingredient-info-calories">Cal {{ ingredient.calories || 100 }}</p>
        <p class="ingredient-info-protein">P {{ ingredient.protein || 100 }}</p>
        <p class="ingredient-info-carbs">C {{ ingredient.carbs || 100 }}</p>
        <p class="ingredient-info-fats">F {{ ingredient.fat || 100 }}</p>
      </div>
    </div>
    <section class="button-section">
      <div class="arrows">
        <p><</p>
      </div>
      <input type="number" value="100">
      <div class="arrows">
        <p>></p>
      </div>
    </section>
  </article>
</template>

<style scoped>
article {
  height: 42px;
  display: flex;
  flex-direction: row;
  background: #586f85;
}

article.even {
  background: #7c98af;
}

.button-section {
  width: 82px;
}

.arrows {
  background: lightskyblue;
  width: 16px;
  height: 24px;
  border-radius: 0.25rem;
  margin: 0 0.25rem;
}

.arrows p {
  display: flex;
  justify-content: center;
  align-items: center;
  color: white;
  margin: 0;
  transform: translateY(-2px);
}

p {
  color: white;
  margin: 0;
}

.info {
  align-items: center;
  width: calc(100% - 82px);
}

.info p {
  display: flex;
  padding: 0 0.25rem;
}

.ingredient-name {
  display: block;
  height: 20px;
  transform: translateY(-2px);
  font-size: 16px;
  text-wrap: nowrap;
  text-overflow: ellipsis;
  overflow: hidden;
  white-space: nowrap;
}

.ingredient-info {
  width: 100%;
  display: flex;
  flex-direction: row;
}

.ingredient-info p {
  font-size: 13px;
  font-weight: bold;
  text-wrap: nowrap;
  width: calc(100% / 4);
  font-family: monospace;
}

section {
  display: flex;
  align-items: center;
  height: 100%;
}

input {
  width: 32px;
  display: flex;
  justify-content: center;
  background: lightskyblue;
  border: none;
  color: white;
}

input[type=number] {
  appearance: textfield; /* Chrome, Safari, Edge */
  text-align: center;
}

input[type=number]::-webkit-inner-spin-button,
input[type=number]::-webkit-outer-spin-button {
  -webkit-appearance: none; /* Chrome, Safari, Edge */
  margin: 0;
}
</style>