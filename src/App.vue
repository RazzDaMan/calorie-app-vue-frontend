<script setup lang="ts">
import {onMounted, ref} from "vue";

let date: Date;
let timeString = ref('');

let ingredients = ref([])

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

async function getIngredients(): Promise<[]>

function updateTime(date: Date) {
  date.setTime(date.getTime() + 1000)
  timeString.value = date.toLocaleDateString() + ' - ' + date.toLocaleTimeString();
}

onMounted(async () => {
  date = await getDate();
  updateTime(date);
  setInterval(() => updateTime(date), 1000);
});
</script>

<template>
  <header>
    <h1>{{ timeString }}</h1>
  </header>
  <main>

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
  position: static;
  top: 0;
  width: 100vw;
}

div {
  display: flex;
  width: 100%;
  background: #739bbb;
}
</style>
