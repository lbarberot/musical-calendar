<template>
  <div id="global" class="page-day">
    <main class="main">
      <div class="main-top">
        <h1 class="main-title">
          Musiques du
          {{ navigationDay }}<sup>{{ navigationDay === 1 ? "er" : "" }}</sup>
          décembre
        </h1>
        <div class="main-navigation extra">
          <nuxtLink
            :to="`${prevDay}`"
            :class="{ disabled: !isPrevDay }"
            :tabindex="isPrevDay ? null : '-1'"
            title="Jour Précédent"
            class="main-navigation_button"
          >
            <span>Jour précédent</span>
            <Icon icon="alt-arrow-left-bold-duotone" />
          </nuxtLink>
          <nuxtLink
            :to="`${nextDay}`"
            :class="{ disabled: !isNextDay }"
            :tabindex="isNextDay ? null : '-1'"
            title="Jour suivant"
            class="main-navigation_button"
          >
            <span>Jour suivant</span>
            <Icon icon="alt-arrow-right-bold-duotone" />
          </nuxtLink>
        </div>
      </div>

      <div :class="`main_content music ${hasMusic ? '--hasMusic' : ''}`">
        <template v-if="hasMusic">
          <div class="music-video">
            <iframe
              :src="`https://www.youtube.com/embed/${currentMusic?.youtubeUrl}?rel=0&color=white`"
              width="560"
              height="315"
              title="YouTube video player"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture;"
              allowfullscreen
            ></iframe>
          </div>

          <div class="music-bottom">
            <div class="music-infos">
              <h2 class="h2">{{ currentMusic?.title }}</h2>
              <p v-if="hasComment">« {{ currentMusic?.comment }} »</p>

              <!-- <div
                v-if="hasComment"
                class="music-comment"
                :class="{ '--act': showComment }"
              >
                <p>{{ currentMusic?.comment }}</p>
              </div> -->
            </div>
            <div class="music-extra">
              <div class="music-actions">
                <p class="author">
                  <nuxtLink
                    :to="`/users/${currentMusic?.user?.id}`"
                    class="music-infos_img"
                  >
                    <span class="avatar">
                      <img
                        :src="`/avatars/${currentMusic?.user?.id}.png`"
                        alt=""
                      />
                    </span>
                    <span class="name">{{ currentMusic?.user?.username }}</span>
                  </nuxtLink>
                </p>

                <!-- <button
                  class="comment"
                  :class="{ '--act': showComment }"
                  @click="toggleComment"
                >
                  <Icon icon="chat-line-linear" />
                </button> -->
              </div>
              <div class="music-actions">
                <button
                  class="discoveries"
                  :class="{ '--act': liked }"
                  @click="toggleLike"
                >
                  <Icon icon="compass-big-bold" />
                  <span>{{ currentMusic?.likesCount ?? 0 }}</span>
                </button>
                <button
                  class="likes"
                  :class="{ '--act': liked }"
                  @click="toggleLike"
                >
                  <Icon icon="heart-bold" />
                  <span>{{ currentMusic?.likesCount ?? 0 }}</span>
                </button>
                <button
                  class="highlights"
                  :class="{ '--act': isHighlighted }"
                  @click="toggleHighlight"
                >
                  <Icon icon="star-bold" />
                  <span>{{ currentMusic?.highlightsCount }}</span>
                </button>
              </div>
            </div>
          </div>
        </template>
        <template v-else>
          <div class="music-empty">
            <p>Aucune musique n'est renseignée pour ce jour.</p>
          </div>
        </template>
      </div>
    </main>
    <Aside
      semanticType="link"
      :datas="musicsOfTheDay"
      :displayAuthor="true"
      :displayActions="false"
      :displayIndex="false"
      :displayImg="true"
      :displayStats="true"
    />
  </div>
</template>

<script setup lang="ts">
import { storeToRefs } from "pinia";
import { useRoute } from "vue-router";
import { useGlobalStore } from "~/stores/GlobalStore";

import { useMusicActions } from "~/composables/useMusicActions";
import type { Music } from "~/types/Music";

// ---------------------------- //
// ------------ STORE --------- //
// ---------------------------- //

const store = useGlobalStore();
const { user: currentUser, currentDay } = storeToRefs(store);

// ---------------------------- //
// --------- ROUTES ----------- //
// ---------------------------- //

definePageMeta({
  middleware: "limit-days",
});

const route = useRoute();
const navigationDay = computed(() => Number(route.params.id));
const navigationMusic = computed(() => Number(route.query.music));

const prevDay = computed(() => navigationDay.value - 1);
const nextDay = computed(() => navigationDay.value + 1);

const isPrevDay = computed(() => prevDay.value > 0);
const isNextDay = computed(
  () =>
    nextDay.value < store.totalDays.length && nextDay.value <= currentDay.value
);

// ---------------------------- //
// ------ DATA FETCHING ------- //
// ---------------------------- //

const { data } = await useFetch<{ musics: Music[] }>("/api/music", {
  key: "all-musics",
  immediate: true,
  server: true,
  lazy: false,
});

const rawData = computed<Music[]>(() => data.value?.musics ?? []);

// ---------------------------- //
// ------ CURRENT MUSIC ------- //
// ---------------------------- //

const musicsOfTheDay = computed(() =>
  rawData.value.filter((music) => music.day === navigationDay.value)
);

const currentMusic = computed(() => {
  return navigationMusic.value
    ? musicsOfTheDay.value.find((music) => music.id === navigationMusic.value)
    : musicsOfTheDay.value[0];
});

const hasMusic = computed(() => musicsOfTheDay.value.length > 0);
const asideTitle = computed(() => {
  return hasMusic.value
    ? `Musiques du jour (${musicsOfTheDay.value.length})`
    : "";
});

// ---------------------------- //
// --------- ACTIONS ---------- //
// ---------------------------- //

const {
  liked,
  toggleLike,
  isHighlighted,
  toggleHighlight,
  hasComment,
  showComment,
  toggleComment,
} = useMusicActions(currentMusic, musicsOfTheDay);
</script>
