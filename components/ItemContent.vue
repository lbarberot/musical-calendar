<template>
  <span class="txt">
    <span class="title">
      {{ data.title }}
    </span>
    <span v-if="displayAuthor" class="author">
      {{ data.user.username }}
    </span>
  </span>
  <span v-if="displayImg" class="img">
    <img
      :src="`https://i.ytimg.com/vi_webp/${data.youtubeUrl}/sddefault.webp`"
      width="142"
      height="80"
      alt=""
    />
  </span>
  <!-- <span v-if="displayActions" class="actions">
    <button>
      <fa icon="arrow-up-long" />
    </button>
    <button>
      <fa icon="arrow-down-long" />
    </button>
  </span> -->
  <!-- <button
    class="delete"
    v-if="displayActions && data.day > today"
    @click="deleteItemById(data.id)"
  >
    <fa icon="xmark" />
  </button> -->
</template>

<script setup lang="ts">
import { useGlobalStore } from "~/stores/GlobalStore";

const props = defineProps<{
  data: any;
  displayAuthor?: boolean;
  displayIndex?: boolean;
  displayActions?: boolean;
  displayImg?: boolean;
  displayStats?: boolean;
}>();

const useAuth = useGlobalStore();
// const today = useAuth.day;

// async function deleteItemById(id: number) {
//   try {
//     const response = await fetch(
//       `${useRuntimeConfig().public.apiBaseUrl}/api/music/${id}`,
//       {
//         method: "DELETE",
//         headers: {
//           "Content-Type": "application/json", // si nécessaire
//         },
//       }
//     );

//     if (!response.ok) {
//       throw new Error(
//         `Erreur lors de la suppression de la musice n°${id}: ${response.status}`
//       );
//     }

//     console.log(`La musique n°${id} a été supprimée avec succès.`);
//     window.location.reload();
//   } catch (error) {
//     console.error("Erreur:", error);
//   }
// }
</script>
