<template>
  <div id="global" class="page-musics">
    <main class="global__content">
      <div class="main__top">
        <h1 class="main__title">Les {{ users.length }} membres</h1>
      </div>

      <div class="main__content">
        <div class="users-filters">
          <!-- <button
              @click="sortOrder = sortOrder === 'asc' ? 'desc' : 'asc'"
              class="sort-button button"
            >
              <fa
                :icon="
                  sortOrder === 'asc'
                    ? 'arrow-up-wide-short'
                    : 'arrow-down-wide-short'
                "
              />
            </button> -->
          <Dropdown v-model="sortBy" :options="sortOptions" />
        </div>
        <ul class="list_users">
          <ItemUser
            v-for="user in sortedUsers"
            :key="user.id"
            :data="user"
            :link="`/users/${user.id}`"
          />
        </ul>
      </div>
    </main>

    <aside class="aside">
      <div class="aside__content">
        <div class="stats-summary">
          <div class="stat-item musics">
            <span class="stat-value">{{ totalStats.musics }}</span>
            <span class="stat-label">Musiques</span>
          </div>
          <div class="stat-item likes">
            <span class="stat-value">{{ totalStats.likes }}</span>
            <span class="stat-label">Likes</span>
          </div>
          <div class="stat-item highlights">
            <span class="stat-value">{{ totalStats.highlights }}</span>
            <span class="stat-label">Highlights</span>
          </div>
        </div>

        <div class="top-category">
          <h2>Plus de likes reçus</h2>
          <ol class="leaderboard">
            <li
              v-for="user in topLikesReceived"
              :key="user.id"
              class="leaderboard-item"
            >
              <nuxtLink :to="`/users/${user.id}`">
                {{ user.username }} ({{ user.totalLikesReceived }})
              </nuxtLink>
            </li>
          </ol>
        </div>

        <div class="top-category">
          <h2>Plus de highlights reçus</h2>
          <ol class="leaderboard">
            <li
              v-for="user in topHighlights"
              :key="user.id"
              class="leaderboard-item"
            >
              <nuxtLink :to="`/users/${user.id}`">
                {{ user.username }} ({{ user.totalHighlightsReceived }})
              </nuxtLink>
            </li>
          </ol>
        </div>
      </div>
    </aside>
  </div>
</template>

<script setup lang="ts">
import type { User } from "~/types/User";

// Data fetching
const { data } = await useFetch<{ users: User[] }>("/api/users", {
  key: "all-users",
  immediate: true,
  server: true,
  lazy: false,
});

const users = computed<User[]>(() => data.value?.users ?? []);

// Options du dropdown
const sortOptions = [
  { value: "id", label: "Ordre d'inscription" },
  { value: "totalLikesReceived", label: "Likes reçus" },
  { value: "totalHighlightsReceived", label: "Highlights reçus" },
  { value: "username", label: "Nom alphabétique" },
];

// Tri des utilisateurs
const sortBy = ref<keyof User>("id");
const sortOrder = ref<"asc" | "desc">("desc");

const sortedUsers = computed(() => {
  if (!users.value.length) return [];

  return [...users.value].sort((a, b) => {
    let aVal = a[sortBy.value];
    let bVal = b[sortBy.value];

    // Gestion spéciale pour les strings
    if (typeof aVal === "string" && typeof bVal === "string") {
      aVal = aVal.toLowerCase();
      bVal = bVal.toLowerCase();
    }

    const result = aVal < bVal ? -1 : aVal > bVal ? 1 : 0;
    return sortOrder.value === "asc" ? result : -result;
  });
});

// Statistiques globales
const totalStats = computed(() => {
  return users.value.reduce(
    (acc, user) => ({
      likes: acc.likes + user.totalLikesGiven,
      highlights: acc.highlights + user.totalHighlightsReceived,
      musics: acc.musics + (user.totalLikesReceived > 0 ? 1 : 0),
    }),
    { likes: 0, highlights: 0, musics: 0 }
  );
});

// Top utilisateurs pour l'aside
const topLikesReceived = computed(() =>
  [...users.value]
    .sort((a, b) => b.totalLikesReceived - a.totalLikesReceived)
    .slice(0, 3)
);

const topHighlights = computed(() =>
  [...users.value]
    .sort((a, b) => b.totalHighlightsReceived - a.totalHighlightsReceived)
    .slice(0, 3)
);

// Head
useHead({
  htmlAttrs: {
    id: "users",
  },
  title: `Les ${users.value.length} membres`,
});
</script>
