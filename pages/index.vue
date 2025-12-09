<template>
  <div id="global" class="page-dashboard">
    <main class="global__content">
      <ul :class="`calendar ${layout}`">
        <li
          v-for="day in totalDays"
          :id="`day_${day.id}`"
          :class="`calendar__day ${dayClass(day.id)}`"
        >
          <nuxtLink
            v-if="day.id <= currentDay"
            :to="`/days/${day.id}`"
            :tabindex="day.id > currentDay ? '-1' : '0'"
          >
            {{ day.id }}
          </nuxtLink>
          <p v-else>
            <fa :icon="day.icon" />
          </p>
        </li>
      </ul>
    </main>

    <button :class="`btn-change-layout ${layout}`" @click="changeLayout">
      <fa icon="arrows-rotate" />
    </button>
  </div>
</template>

<script setup lang="ts">
import { storeToRefs } from "pinia";
import { useGlobalStore } from "~/stores/GlobalStore";

// ---------------------------- //
// ---------- STORE ----------- //
// ---------------------------- //

const store = useGlobalStore();
const { currentDay, totalDays } = storeToRefs(store);

// ---------------------------- //
// ---------- GLOBAL ---------- //
// ---------------------------- //

useHead({
  htmlAttrs: {
    id: "dashboard",
  },
});

// ---------------------------- //
// ---------- LAYOUT ---------- //
// ---------------------------- //

const dayClass = (day: number) => {
  if (day > currentDay.value) return "--disabled";
  if (day === currentDay.value) return "--current-day";
};

const layout = ref("--grid");
const changeLayout = () => {
  if (layout.value === "--grid") {
    layout.value = "--list";
  } else {
    layout.value = "--grid";
  }
};
</script>
