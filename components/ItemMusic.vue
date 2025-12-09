<template>
  <li class="item_music" :class="{ active: data.id === routeId }">
    <nuxtLink
      v-if="semanticType === 'link'"
      :to="`/days/${data.day}?music=${data.id}`"
    >
      <ItemContent
        :data="data"
        :displayAuthor="displayAuthor"
        :displayIndex="displayIndex"
        :displayActions="displayActions"
        :displayImg="displayImg"
        :displayStats="displayStats"
      />
    </nuxtLink>

    <span v-else>
      <ItemContent
        :data="data"
        :displayAuthor="displayAuthor"
        :displayIndex="displayIndex"
        :displayActions="displayActions"
        :displayImg="displayImg"
        :displayStats="displayStats"
      />
    </span>
  </li>
</template>

<script setup lang="ts">
import { useRoute } from "vue-router";
import type { Music } from "~/types/Music";

const props = defineProps<{
  semanticType?: "link" | undefined;
  data: Music;
  displayAuthor?: boolean;
  displayIndex?: boolean;
  displayActions?: boolean;
  displayImg?: boolean;
  displayStats?: boolean;
}>();

const route = useRoute();
const routeId = computed(() => Number(route.query.music));
</script>
