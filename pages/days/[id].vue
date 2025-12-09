<template>
  <div id="global" class="page-day">
    <main class="global__content">
      <div class="main__top">
        <h1 class="main__title">{{ navigationDay }} décembre</h1>
        <div class="main__navigation main__top_extra">
          <nuxtLink
            :to="`${prevDay}`"
            :class="{ disabled: !isPrevDay }"
            :tabindex="isPrevDay ? null : '-1'"
            title="Jour Précédent"
            class="main__navigation_button"
          >
            <span>Jour précédent</span>
            <fa icon="caret-left" />
          </nuxtLink>
          <nuxtLink
            :to="`${nextDay}`"
            :class="{ disabled: !isNextDay }"
            :tabindex="isNextDay ? null : '-1'"
            title="Jour suivant"
            class="main__navigation_button"
          >
            <span>Jour suivant</span>
            <fa icon="caret-right" />
          </nuxtLink>
        </div>
      </div>

      <div :class="`main_content music ${hasMusic ? '--hasMusic' : ''}`">
        <template v-if="hasMusic">
          <div class="music__video glass">
            <iframe
              :src="`https://www.youtube.com/embed/${currentMusic?.youtubeUrl}`"
              width="560"
              height="315"
              title="YouTube video player"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowfullscreen
            ></iframe>
          </div>

          <div class="music__bottom">
            <div class="music__infos">
              <div class="music__infos_txt">
                <h2 class="h2">{{ currentMusic?.title }}</h2>
                <p class="author">
                  <nuxtLink :to="`/users/${currentMusic?.user?.id}`">
                    {{ currentMusic?.user?.username }}
                  </nuxtLink>
                </p>
              </div>
              <div class="music__infos_img">
                <img :src="`/avatars/${currentMusic?.user?.id}.png`" alt="" />
              </div>
            </div>

            <div
              v-if="hasComment"
              class="music__comment"
              :class="{ '--act': showComment }"
            >
              <p>{{ currentMusic?.comment }}</p>
            </div>

            <div class="music__actions">
              <button
                v-if="hasComment"
                class="button comment"
                :class="{ '--act': showComment }"
                @click="toggleComment"
              >
                <fa icon="quote-left" />
              </button>
              <button
                class="button likes"
                :class="{ '--act': liked }"
                @click="toggleLike"
              >
                <fa :icon="liked ? 'solid heart' : 'regular heart'" />
                <span>{{ currentMusic?.likesCount ?? 0 }}</span>
              </button>
              <button
                class="button highlights"
                :class="{ '--act': isHighlighted }"
                @click="toggleHighlight"
              >
                <fa :icon="isHighlighted ? 'solid star' : 'regular star'" />
                <span>{{ currentMusic?.highlightsCount }}</span>
              </button>
            </div>
          </div>
        </template>
        <template v-else>
          <div class="music__empty glass">
            <p>Aucune musique n'est renseignée pour ce jour.</p>
          </div>
        </template>
      </div>
    </main>
    <Aside
      :title="`${hasMusic ? asideTitle : ''}`"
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
