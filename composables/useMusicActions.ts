import { computed, ref, watchEffect } from "vue";
import { useGlobalStore } from "~/stores/GlobalStore";
import type { Music } from "~/types/Music";

// State global partagé entre toutes les instances
const globalHighlightState = ref<Record<number, number | null>>({});

export function useMusicActions(
  music: Ref<Music | null | undefined>,
  musicsOfTheDay: Ref<Music[]>
) {
  const store = useGlobalStore();
  const currentUser = store.user;

  // --- LIKE ---
  const liked = ref(false);

  watchEffect(async () => {
    if (!music.value?.id) return;
    try {
      const { liked: isLiked } = await $fetch("/api/likes/check", {
        query: { musicId: music.value.id },
      });
      liked.value = isLiked;
    } catch (err) {
      console.error("Erreur check like :", err);
    }
  });

  async function toggleLike() {
    if (!music.value?.id) return;
    try {
      const { liked: newState } = await $fetch("/api/likes", {
        method: "POST",
        body: { musicId: music.value.id },
      });
      liked.value = newState;
      music.value.likesCount += newState ? 1 : -1;
    } catch (err) {
      console.error("Erreur toggle like :", err);
    }
  }

  // --- HIGHLIGHT ---
  const isHighlighted = computed(() => {
    if (!music.value?.id || !music.value?.day) return false;
    return globalHighlightState.value[music.value.day] === music.value.id;
  });

  // Initialiser l'état pour cette musique
  watchEffect(async () => {
    if (!music.value?.id || !currentUser?.id || !music.value?.day) return;

    // Ne vérifier que si on n'a pas encore d'info pour ce jour
    if (globalHighlightState.value[music.value.day] === undefined) {
      try {
        const { highlighted } = await $fetch("/api/highlights/check", {
          query: { musicId: music.value.id },
        });

        if (highlighted) {
          globalHighlightState.value[music.value.day] = music.value.id;
        } else if (globalHighlightState.value[music.value.day] === undefined) {
          // Marquer qu'on a vérifié ce jour (null = pas de highlight ce jour)
          globalHighlightState.value[music.value.day] = null;
        }
      } catch (err) {
        console.error("Erreur check highlight :", err);
      }
    }
  });

  async function toggleHighlight() {
    if (!currentUser || !music.value?.id || !music.value?.day) return;

    const previousHighlightedId = globalHighlightState.value[music.value.day];

    try {
      const { highlighted } = await $fetch("/api/highlights", {
        method: "POST",
        body: { musicId: music.value.id },
      });

      // Mettre à jour le state global
      if (highlighted) {
        globalHighlightState.value[music.value.day] = music.value.id;
        music.value.highlightsCount += 1;

        // Décrémenter l'ancienne musique si elle était différente
        if (previousHighlightedId && previousHighlightedId !== music.value.id) {
          const previousMusic = musicsOfTheDay.value.find(
            (m) => m.id === previousHighlightedId
          );
          if (previousMusic) {
            previousMusic.highlightsCount -= 1;
          }
        }
      } else {
        globalHighlightState.value[music.value.day] = null;
        music.value.highlightsCount -= 1;
      }
    } catch (err) {
      console.error("Erreur toggle highlight :", err);
    }
  }

  // --- COMMENT ---
  const showComment = ref(false);

  const hasComment = computed(() => !!music.value?.comment);

  watchEffect(() => {
    showComment.value = !!music.value?.comment;
  });

  function toggleComment() {
    showComment.value = !showComment.value;
  }

  return {
    liked,
    toggleLike,
    isHighlighted,
    toggleHighlight,
    hasComment,
    showComment,
    toggleComment,
  };
}
