<template>
  <aside class="aside">
    <h2 class="aside__title">{{ title }}</h2>
    <ul class="list_musics">
      <ItemMusic
        v-for="data in datas"
        :semanticType="semanticType"
        :data="data"
        :displayAuthor="displayAuthor"
        :displayActions="displayActions"
        :displayIndex="displayIndex"
        :displayImg="displayImg"
        :displayStats="displayStats"
        :link="`/days/${data.day}?music=${data.id}`"
      />
    </ul>
  </aside>
</template>

<script setup lang="ts">
import type { Music } from "~/types/Music";

const props = defineProps<{
  title?: string;
  semanticType?: "link" | undefined;
  datas: Music[];
  displayAuthor?: boolean;
  displayIndex?: boolean;
  displayActions?: boolean;
  displayImg?: boolean;
  displayStats?: boolean;
}>();
</script>
