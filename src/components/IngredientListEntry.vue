<script setup lang="ts">
import type Ingredient from "../types/Ingredient.ts";

const props = defineProps<{
  ingredient: Ingredient,
  index: number,
  small: boolean
}>();
</script>

<template>
  <article :class="{'even': index % 2 == 0}">
    <p class="ingredient-name">{{ index + 1 }}. {{ props.ingredient.name }}</p>
    <p class="ingredient-data">{{ small ? 'cals' : 'calories' }}:
      {{ String(props.ingredient.calories.toString()).padEnd(3, ' ') }} </p>
    <p class="ingredient-data">{{ small ? 'prot' : 'protein' }}:
      {{ String(props.ingredient.protein.toString()).padEnd(3, ' ') }} </p>
    <p class="ingredient-data">carbs: {{ String(props.ingredient.carbs.toString()).padEnd(3, ' ') }} </p>
    <p class="ingredient-data">fat: {{ String(props.ingredient.fat.toString()).padEnd(3, ' ') }}</p>
  </article>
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

.even {
  background: #7c98af;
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
</style>