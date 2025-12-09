<template>
  <div id="global" class="page-user">
    <main class="global__content">
      <div class="main__top">
        <div class="main__top_avatar">
          <img
            :src="`/avatars/${currentUserData?.id}.png`"
            width="60"
            height="60"
            alt=""
          />
        </div>
        <h1 class="main__title">Profil de {{ currentUserData?.username }}</h1>
        <div class="main__navigation main__top_extra">
          <nuxtLink
            :to="`/users/${prevUser}`"
            :class="{ disabled: !isPrevUser }"
            :tabindex="isPrevUser ? null : '-1'"
            title="Utilisateur précédent"
            class="main__navigation_button"
          >
            <span>Précédent</span>
            <fa icon="caret-left" />
          </nuxtLink>
          <nuxtLink
            :to="`/users/${nextUser}`"
            :class="{ disabled: !isNextUser }"
            :tabindex="isNextUser ? null : '-1'"
            title="Utilisateur suivant"
            class="main__navigation_button"
          >
            <span>Suivant</span>
            <fa icon="caret-right" />
          </nuxtLink>
        </div>
      </div>

      <div class="main_content user-profile" v-if="currentUserData">
        <div class="awards">
          <h2>Statistiques</h2>
          <div class="user_awards">
            <div class="award-item likes-given">
              <div class="award-label">
                <span>Likes donnés</span>
              </div>
              <div class="award-number">
                {{ currentUserData.totalLikesGiven }}
              </div>
            </div>
            <div class="award-item likes-received">
              <div class="award-label">
                <span>Likes reçus</span>
              </div>
              <div class="award-number">
                {{ currentUserData.totalLikesReceived }}
              </div>
            </div>
            <div class="award-item highlights-given">
              <div class="award-label">
                <span>Highlights donnés</span>
              </div>
              <div class="award-number">
                {{ currentUserData.totalHighlightsGiven }}
              </div>
            </div>
            <div class="award-item highlights-received">
              <div class="award-label">
                <span>Highlights reçus</span>
              </div>
              <div class="award-number">
                {{ currentUserData.totalHighlightsReceived }}
              </div>
            </div>
          </div>
        </div>

        <!-- Top 3 des musiques les plus populaires -->
        <div class="podium" v-if="topMusics.length > 0">
          <h2>Top 3 musiques</h2>
          <div class="podium-items">
            <nuxtLink
              v-for="(music, index) in topMusics"
              :key="music.id"
              :to="`/${music.day}?music=${music.id}`"
              :class="`podium-item rank-${index + 1}`"
            >
              <div class="rank">
                <fa :icon="index === 0 ? 'crown' : 'award'" />
                <span class="rank-number">#{{ index + 1 }}</span>
              </div>
              <div class="img">
                <img
                  :src="`https://i.ytimg.com/vi_webp/${music.youtubeUrl}/maxresdefault.webp`"
                  :alt="music.title"
                />
              </div>
              <div class="music-info">
                <h4>{{ music.title }}</h4>
                <div class="music-stats">
                  <span class="likes">
                    <fa icon="heart" /> {{ music.likesCount }}
                  </span>
                  <span class="highlights">
                    <fa icon="star" /> {{ music.highlightsCount }}
                  </span>
                </div>
              </div>
            </nuxtLink>
          </div>
        </div>
      </div>

      <div class="main_content" v-else>
        <div class="placeholder error">
          <p>Utilisateur introuvable</p>
        </div>
      </div>
    </main>

    <Aside
      :title="`Musiques ajoutées (${userMusics.length})`"
      semanticType="link"
      :datas="userMusics"
      :displayAuthor="false"
      :displayActions="false"
      :displayIndex="true"
      :displayImg="true"
      :displayStats="true"
    />
  </div>
</template>

<script setup lang="ts">
import { useGlobalStore } from "~/stores/GlobalStore";
import type { Music } from "~/types/Music";

// Types pour les données étendues
interface ExtendedUser {
  id: number;
  username: string;
  createdAt: string;
  totalLikesGiven: number;
  totalHighlightsGiven: number;
  totalLikesReceived: number;
  totalHighlightsReceived: number;
  musics: Music[];
  likes: Array<{
    id: string;
    createdAt: string;
    music: {
      id: number;
      title: string;
      day: number;
      user: { username: string };
    };
  }>;
  highlights: Array<{
    id: string;
    createdAt: string;
    music: {
      id: number;
      title: string;
      day: number;
      user: { username: string };
    };
  }>;
}

// ---------------------------- //
// ------------ STORE --------- //
// ---------------------------- //

const store = useGlobalStore();
const { user: currentUser, currentDay } = storeToRefs(store);

// ---------------------------- //
// ---------- GLOBAL ---------- //
// ---------------------------- //

const route = useRoute();
const navigationUser = computed(() => Number(route.params.id));

// ---------------------------- //
// ------ DATA FETCHING ------- //
// ---------------------------- //

// Récupérer les données détaillées de l'utilisateur
const { data: currentUserData } = await useFetch<ExtendedUser>(
  `/api/users/${navigationUser.value}`,
  {
    key: `user-${navigationUser.value}`,
    immediate: true,
    server: true,
    lazy: false,
  }
);

// Récupérer la liste des utilisateurs pour la navigation
const { data: usersListData } = await useFetch<{
  users: Array<{ id: number }>;
}>("/api/users", {
  key: "users-list-nav",
  immediate: true,
  server: true,
  lazy: false,
});

// ---------------------------- //
// --------- NAVIGATION ------- //
// ---------------------------- //

const userIds = computed(
  () => usersListData.value?.users.map((u) => u.id).sort((a, b) => a - b) || []
);

const currentIndex = computed(() =>
  userIds.value.findIndex((id) => id === navigationUser.value)
);

const prevUser = computed(() => {
  const prevIndex = currentIndex.value - 1;
  return prevIndex >= 0
    ? userIds.value[prevIndex]
    : userIds.value[userIds.value.length - 1];
});

const nextUser = computed(() => {
  const nextIndex = currentIndex.value + 1;
  return nextIndex < userIds.value.length
    ? userIds.value[nextIndex]
    : userIds.value[0];
});

const isPrevUser = computed(() => userIds.value.length > 1);
const isNextUser = computed(() => userIds.value.length > 1);

// ---------------------------- //
// ---------- MUSICS ---------- //
// ---------------------------- //

const userMusics = computed<Music[]>(() => {
  if (!currentUserData.value) return [];

  const musics = currentUserData.value.musics || [];
  const sortedMusics = [...musics].sort((a, b) => a.day - b.day);

  // Filtrer selon si c'est le profil de l'utilisateur connecté ou non
  return currentUser.value?.id === navigationUser.value
    ? sortedMusics
    : sortedMusics.filter((m) => m.day <= currentDay.value);
});

// ---------------------------- //
// --------- COMPUTED --------- //
// ---------------------------- //

// Top 3 musiques les plus populaires (combinaison likes + highlights)
const topMusics = computed(() => {
  if (!currentUserData.value) return [];

  return userMusics.value
    .map((music) => ({
      ...music,
      totalPopularity: music.likesCount + music.highlightsCount * 2, // Highlights comptent double
    }))
    .sort((a, b) => b.totalPopularity - a.totalPopularity)
    .slice(0, 3);
});

// ---------------------------- //
// --------- HEAD ------------- //
// ---------------------------- //

useHead({
  htmlAttrs: {
    id: "user-profile",
  },
  title: computed(
    () => `Profil de ${currentUserData.value?.username || "Utilisateur"}`
  ),
});

// ---------------------------- //
// --------- METHODS ---------- //
// ---------------------------- //

function formatDate(dateString: string) {
  return new Date(dateString).toLocaleDateString("fr-FR", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}
</script>
