<template>
  <div id="global" class="page-musics">
    <div v-if="globalError" class="global-error">
      <div>
        <fa icon="circle-exclamation"></fa>
        <h2 class="h2">Erreur de chargement des données</h2>
      </div>
    </div>

    <main v-else class="global__content">
      <div class="main__top">
        <h1 class="main__title">Modifier mes musiques</h1>
        <div class="main__top_extra">
          <p>{{ rawData.length }} / {{ totalDays.length }}</p>
        </div>
      </div>

      <div class="main__content">
        <ul class="managed-musics list">
          <li v-for="day in totalDays.length" :key="day">
            <label
              :for="`day_${day}`"
              :title="musicsByDay[day]?.title"
              :class="{
                '--empty': !musicsByDay[day],
                '--active': day === slot,
              }"
            >
              <span v-if="musicsByDay[day]" class="txt">
                {{ musicsByDay[day]?.title }}
              </span>
              <span class="img">
                <span>
                  {{ day }}
                </span>
                <img
                  v-if="musicsByDay[day]"
                  :src="`https://i.ytimg.com/vi_webp/${musicsByDay[day]?.youtubeUrl}/sddefault.webp`"
                  alt=""
                />
              </span>
            </label>

            <input
              :id="`day_${day}`"
              :value="day"
              type="radio"
              name="music_days"
              v-model="slot"
              @change="selectSlot"
            />
          </li>
        </ul>
      </div>
    </main>

    <aside v-if="!globalError" class="aside">
      <h2 class="h2">Jour n°{{ slot }}</h2>
      <form
        class="manage-form"
        @submit.prevent="saveMusic"
        @keydown="handleKeyDown"
      >
        <p class="form_message warning">
          <fa icon="circle-info" />
          En raison des limites de requêtes de l'API YouTube, merci de formuler
          des recherches précises pour améliorer vos résultats.
        </p>

        <div class="manage-form__search">
          <FormField
            type="text"
            id="add_music_url"
            label="Musique Youtube"
            v-model="inputSearch"
          />
          <button
            class="btn-search"
            type="button"
            @click="fetchYoutube"
            :disabled="!inputSearch"
          >
            <fa icon="magnifying-glass" />
          </button>
        </div>

        <p v-if="formError" class="form_message error">
          <fa icon="circle-exclamation" />
          {{ formError }}
        </p>

        <div class="manage-form__results" v-if="youtubeResults">
          <div class="musics">
            <div
              class="item_music"
              v-for="result in youtubeResults"
              :key="result.id.videoId"
            >
              <span>
                <span class="txt">
                  <label class="title" :for="result.id.videoId">
                    {{ result.snippet.title }}
                  </label>
                  <input
                    :id="result.id.videoId"
                    :value="result"
                    v-model="youtubeSelectedMusic"
                    type="radio"
                    name="youtubeResult"
                    @change="youtubeSelectMusic"
                  />
                  <span class="author">{{ result.snippet.channelTitle }}</span>
                </span>
                <span class="img">
                  <img
                    :src="result.snippet.thumbnails.default.url"
                    :width="result.snippet.thumbnails.default.width"
                    :height="result.snippet.thumbnails.default.height"
                    alt=""
                  />
                </span>
              </span>
            </div>
          </div>
        </div>

        <FormField
          type="text"
          id="add_music_title"
          label="Titre de la musique"
          v-model="inputTitle"
        />
        <FormField
          type="textarea"
          id="add_music_comment"
          label="Commentaire"
          :max-length="300"
          v-model="inputComment"
        />

        <div class="manage-form__actions">
          <FormField type="submit" value="Enregistrer" :disabled="isDisabled" />
          <button
            v-if="!emptySlot"
            @click="deleteItemById(inputId)"
            class="submit --danger"
            type="button"
          >
            <fa icon="trash" />
          </button>
        </div>
      </form>
    </aside>

    <div v-if="isVisible" class="notification" :class="currentClass">
      {{ message }}
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, onMounted, ref } from "vue";
import { useGlobalStore } from "~/stores/GlobalStore";
import type {
  CreateMusicPayload,
  Music,
  UpdateMusicPayload,
} from "~/types/Music";
import type { YoutubeResponse } from "~/types/Youtube";

// ---------------------------- //
// ---------- GLOBAL ---------- //
// ---------------------------- //

useHead({
  htmlAttrs: {
    id: "manage-musics",
  },
});

const globalError = ref(false);
const { notify, message, isVisible, currentClass } = useNotification();

// ---------------------------- //
// ---------- STORE ----------- //
// ---------------------------- //

const store = useGlobalStore();
const { totalDays } = storeToRefs(store);

// ---------------------------- //
// ------ DATA FETCHING ------- //
// ---------------------------- //

const { data, error, refresh } = await useFetch<{ musics: Music[] }>(
  "/api/music/me",
  {
    key: "all-musics",
    immediate: true,
    server: true,
    lazy: false,
  }
);

if (error.value) {
  console.error("Erreur lors du chargement des musiques :", error.value);
}

const rawData = computed<Music[]>(() => data.value?.musics ?? []);

const musicsByDay = computed<(Music | null)[]>(() => {
  const result: (Music | null)[] = [];
  for (let day = 0; day <= totalDays.value.length; day++) {
    const music = rawData.value.find((m) => m.day === day) || null;
    result.push(music);
  }
  return result;
});

const getNextFreeSlot = (start: number): number => {
  for (let day = start + 1; day <= totalDays.value.length; day++) {
    const music = rawData.value.find((m) => m.day === day);
    if (!music) return day;
  }
  return start; // fallback: on revient sur le même si tout est rempli
};

const slot = ref(getNextFreeSlot(0));
const emptySlot = ref(true);

// ---------------------------- //
// -------- FORM STATE -------- //
// ---------------------------- //

const inputDate = new Date();
const inputSearch = ref("");
const inputUrl = ref("");
const inputId = ref();
const inputTitle = ref("");
const inputComment = ref<string | undefined>(undefined);
const formError = ref("");

const isDisabled = computed(() => {
  return !inputUrl.value;
});

// -------------------------------- //
// -------- SLOT SELECTION -------- //
// -------------------------------- //

const selectSlot = async () => {
  const activeMusic =
    rawData.value.find((music) => music.day === slot.value) ?? null;

  if (activeMusic?.id) {
    try {
      const { id, youtubeUrl, title, comment } = await $fetch<Music>(
        `/api/music/${activeMusic.id}`
      );

      inputSearch.value = `https://www.youtube.com/watch?v=${youtubeUrl}`;
      inputTitle.value = title;
      inputId.value = id;
      inputUrl.value = youtubeUrl;
      inputComment.value = comment ?? "";
      emptySlot.value = false;
    } catch (err) {
      console.error("Erreur fetch musique :", err);
      emptySlot.value = true;
    }
  } else {
    // No music in that slot
    inputSearch.value = "";
    inputTitle.value = "";
    inputId.value = "";
    inputUrl.value = "";
    inputComment.value = "";
    emptySlot.value = true;
  }

  youtubeResults.value = "";
  inputSearchCheck.value = "";
};

onMounted(() => {
  selectSlot();
});

// ---------------------------- //
// -------- YOUTUBE API ------- //
// ---------------------------- //

const youtubeResults = ref();
const youtubeSelectedMusic = ref();
const inputSearchCheck = ref("");

const youtubeSelectMusic = () => {
  inputUrl.value = youtubeSelectedMusic.value.id.videoId;
  inputTitle.value = youtubeSelectedMusic.value.snippet.title;
};

const fetchYoutube = async () => {
  if (inputSearch.value === "") {
    formError.value = "Taper le nom d'une musique pour lancer la recherche.";
    return;
  }
  if (inputSearch.value === inputSearchCheck.value) {
    formError.value = "Veuillez changer l'intitulé de votre recherche.";
    return;
  }

  try {
    const fetched = await $fetch<YoutubeResponse>("/api/search-youtube", {
      params: { q: inputSearch.value },
    });

    youtubeResults.value = fetched.items;
    inputSearchCheck.value = inputSearch.value;
    formError.value = "";
  } catch (err) {
    console.error("Erreur YouTube:", err);
    formError.value = "Erreur lors de la recherche sur YouTube.";
  }
};

const handleKeyDown = (event: KeyboardEvent) => {
  if (event.key === "Enter") {
    event.preventDefault();
    fetchYoutube();
  }
};

// ---------------------------- //
// -------- MUTATIONS --------- //
// ---------------------------- //

const createMusic = async (payload: CreateMusicPayload): Promise<Music> => {
  const { music } = await $fetch<{ music: Music }>("/api/music", {
    method: "POST",
    body: payload,
  });

  return music;
};

const updateMusic = async (
  id: number,
  payload: UpdateMusicPayload
): Promise<Music> => {
  return await $fetch<Music>(`/api/music/${id}`, {
    method: "PATCH",
    body: payload,
  });
};

const deleteMusic = async (id: number): Promise<void> => {
  await $fetch(`/api/music/${id}`, {
    method: "DELETE",
  });
};

const saveMusic = async () => {
  if (!inputUrl.value) {
    formError.value = "Aucune musique sélectionnée";
    return;
  }

  if (!store.user?.id || !store.user?.username) {
    formError.value = "Utilisateur non authentifié";
    return;
  }

  try {
    if (emptySlot.value) {
      await createMusic({
        title: inputTitle.value,
        youtubeUrl: youtubeSelectedMusic.value.id.videoId,
        comment: inputComment.value ? inputComment?.value.trim() : "",
        day: slot.value,
      });

      await refresh();
      await nextTick();
      slot.value = getNextFreeSlot(slot.value);
      await selectSlot();
      notify("success", "Musique ajoutée avec succès");
    } else {
      await updateMusic(inputId.value, {
        title: inputTitle.value,
        comment: inputComment.value ? inputComment?.value.trim() : "",
        youtubeUrl: inputUrl.value,
      });

      await refresh();
      await nextTick();
      await selectSlot();

      const index = data.value?.musics?.findIndex(
        (m) => m.id === inputId.value
      );
      if (index !== undefined && index !== -1 && data.value?.musics) {
        data.value.musics[index] = {
          ...data.value.musics[index],
          title: inputTitle.value,
          comment: inputComment.value ? inputComment?.value.trim() : undefined,
          youtubeUrl: inputUrl.value,
        };
      }
      notify("success", "Musique mise à jour avec succès");
    }
  } catch (err) {
    notify("error", `Une erreur est survenue : ${err}`);
    console.error("Erreur saveMusic :", err);
  }
};

const deleteItemById = async (id: number) => {
  try {
    await deleteMusic(id);
    await refresh();
    await nextTick();
    await selectSlot();
    notify("success", "Musique supprimée avec succès");
  } catch (err) {
    notify("error", `Une erreur est survenue : ${err}`);
    console.error("Erreur deleteItemById :", err);
  }
};
</script>
