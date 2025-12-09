<template>
  <li class="item_user">
    <nuxtLink :to="link">
      <span class="txt">
        <span class="title">
          {{ data.username }}
        </span>
        <span class="infos">
          <span class="likes likes-received" title="Likes reçus">
            <fa icon="heart" />
            {{ data.totalLikesReceived }}
          </span>
          <span class="highlights highlights-received" title="Highlights reçus">
            <fa icon="star" />
            {{ data.totalHighlightsReceived }}
          </span>
          <!-- <span class="likes likes-given" title="Likes donnés">
            <fa icon="hand-holding-heart" />
            {{ data.totalLikesGiven }}
          </span>
          <span class="highlights highlights-given" title="Highlights donnés">
            <fa icon="wand-sparkles" />
            {{ data.totalHighlightsGiven }}
          </span> -->
        </span>
      </span>
      <span class="img">
        <img :src="`/avatars/${data.id}.png`" :width="60" :height="60" alt="" />
      </span>
    </nuxtLink>
  </li>
</template>

<script setup lang="ts">
import type { User } from "~/types/User";

defineProps<{
  data: User;
  link: string;
}>();
</script>
