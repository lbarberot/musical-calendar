<template>
  <div id="global" class="page-likes">
    <main class="global__content">
      <div class="main__top">
        <h1 class="main__title">Mes interactions ({{ activeTab }})</h1>
        <div class="main__navigation main__top_extra">
          <button :class="`switch-toggle ${activeTab}`" @click="switchTab()">
            <fa icon="star" />
            <fa icon="heart" />
          </button>
        </div>
      </div>

      <div class="main__content">
        <!-- Liste des Likes -->
        <div v-if="activeTab === 'likes'" class="interactions-list">
          <div v-if="likes.length === 0" class="empty-state glass">
            <fa icon="heart" />
            <p>Vous n'avez pas encore liké de musique.</p>
          </div>
          <ul v-else class="list_musics">
            <ItemMusic
              v-for="like in likes"
              :key="like.id"
              :data="like.music"
              semanticType="link"
              :displayAuthor="true"
              :displayIndex="false"
              :displayActions="false"
              :displayImg="true"
              :displayStats="true"
            />
          </ul>
        </div>

        <!-- Liste des Highlights -->
        <div v-if="activeTab === 'highlights'" class="interactions-list">
          <div v-if="highlights.length === 0" class="empty-state glass">
            <fa icon="star" />
            <p>Vous n'avez pas encore mis de musique en highlight.</p>
          </div>
          <ul v-else class="list">
            <ItemMusic
              v-for="highlight in highlights"
              :key="highlight.id"
              :data="highlight.music"
              semanticType="link"
              :displayAuthor="true"
              :displayIndex="false"
              :displayActions="false"
              :displayImg="true"
              :displayStats="true"
            />
          </ul>
        </div>
      </div>
    </main>

    <aside class="aside">
      <div class="aside__content">
        <div class="stats-summary">
          <div class="stat-item likes">
            <span class="stat-value">{{ likes.length }}</span>
            <span class="stat-label">Likes donnés</span>
          </div>
          <div class="stat-item highlights">
            <span class="stat-value">{{ highlights.length }}</span>
            <span class="stat-label">Highlights donnés</span>
          </div>
        </div>

        <div v-if="topArtists.length > 0" class="top-category">
          <h2>Membres favoris</h2>
          <ol class="leaderboard">
            <li
              v-for="(artist, index) in topArtists"
              :key="artist.userId"
              class="leaderboard-item"
            >
              <nuxtLink :to="`/users/${artist.userId}`">
                <fa v-if="index + 1 === 1" icon="trophy" />
                <fa v-else icon="medal" />
                {{ artist.username }} - {{ artist.count }} musique<template
                  v-if="artist.count > 1"
                  >s</template
                >
                likée<template v-if="artist.count > 1">s</template>
              </nuxtLink>
            </li>
          </ol>
        </div>

        <div v-if="topDays.length > 0" class="top-category">
          <h2>Jours favoris</h2>
          <ol class="leaderboard">
            <li
              v-for="(day, index) in topDays"
              :key="day.day"
              class="leaderboard-item"
            >
              <nuxtLink :to="`/days/${day.day}`">
                <fa v-if="index + 1 === 1" icon="trophy" />
                <fa v-else icon="medal" />
                Jour {{ day.day }} - {{ day.count }} musique<template
                  v-if="day.count > 1"
                  >s</template
                >
                likée<template v-if="day.count > 1">s</template>
              </nuxtLink>
            </li>
          </ol>
        </div>
      </div>
    </aside>

    <div v-if="isVisible" class="notification" :class="currentClass">
      {{ message }}
    </div>
  </div>
</template>

<script setup lang="ts">
import type { Music } from "~/types/Music";

// ---------------------------- //
// ---------- GLOBAL ---------- //
// ---------------------------- //

useHead({
  htmlAttrs: {
    id: "likes-page",
  },
  title: "Mes interactions",
});

const { notify, message, isVisible, currentClass } = useNotification();

// ---------------------------- //
// ------ DATA FETCHING ------- //
// ---------------------------- //

interface LikeItem {
  id: string;
  createdAt: Date;
  music: Music;
}

interface HighlightItem {
  id: string;
  createdAt: Date;
  day: number;
  music: Music;
}

const { data, refresh } = await useFetch<{
  likes: LikeItem[];
  highlights: HighlightItem[];
}>("/api/likes", {
  key: "user-interactions",
  immediate: true,
  server: true,
  lazy: false,
});

const likes = computed<LikeItem[]>(() => data.value?.likes ?? []);
const highlights = computed<HighlightItem[]>(
  () => data.value?.highlights ?? []
);

// ---------------------------- //
// --------- TAB STATE -------- //
// ---------------------------- //

const activeTab = ref<"likes" | "highlights">("likes");
const switchTab = () => {
  activeTab.value = activeTab.value === "likes" ? "highlights" : "likes";
};

// ---------------------------- //
// -------- STATISTICS -------- //
// ---------------------------- //

const topArtists = computed(() => {
  const artistCounts = new Map<number, { username: string; count: number }>();

  likes.value.forEach((like) => {
    const userId = like.music.user.id;
    const current = artistCounts.get(userId);
    if (current) {
      current.count++;
    } else {
      artistCounts.set(userId, {
        username: like.music.user.username,
        count: 1,
      });
    }
  });

  return Array.from(artistCounts.entries())
    .map(([userId, data]) => ({ userId, ...data }))
    .sort((a, b) => b.count - a.count)
    .slice(0, 5);
});

const topDays = computed(() => {
  const dayCounts = new Map<number, number>();

  [...likes.value, ...highlights.value].forEach((item) => {
    const day = item.music.day;
    dayCounts.set(day, (dayCounts.get(day) || 0) + 1);
  });

  return Array.from(dayCounts.entries())
    .map(([day, count]) => ({ day, count }))
    .sort((a, b) => b.count - a.count)
    .slice(0, 5);
});

// ---------------------------- //
// --------- ACTIONS ---------- //
// ---------------------------- //

const removeLike = async (musicId: number) => {
  try {
    await $fetch("/api/likes", {
      method: "POST",
      body: { musicId },
    });
    await refresh();
    notify("success", "Like retiré avec succès");
  } catch (error) {
    console.error("Erreur lors du retrait du like:", error);
    notify("error", "Erreur lors du retrait du like");
  }
};

const removeHighlight = async (musicId: number) => {
  try {
    await $fetch("/api/highlights", {
      method: "POST",
      body: { musicId },
    });
    await refresh();
    notify("success", "Highlight retiré avec succès");
  } catch (error) {
    console.error("Erreur lors du retrait du highlight:", error);
    notify("error", "Erreur lors du retrait du highlight");
  }
};

// ---------------------------- //
// --------- HELPERS ---------- //
// ---------------------------- //

const formatDate = (date: Date | string) => {
  return new Date(date).toLocaleDateString("fr-FR", {
    day: "numeric",
    month: "long",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
};
</script>
