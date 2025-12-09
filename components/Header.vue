<template>
  <header class="header">
    <div class="header__top">
      <nuxtLink
        class="header__avatar"
        :to="`/users/${safeUser.id}`"
        :title="safeUser.username"
      >
        <img
          :src="`/avatars/${safeUser.id}.png`"
          width="60"
          height="60"
          alt=""
        />
      </nuxtLink>
    </div>

    <div class="header__main">
      <nav class="header__nav">
        <ul>
          <li v-for="link in links">
            <nuxtLink :to="link.url" :class="link.class" :title="link.label">
              <fa :icon="link.icon" />
            </nuxtLink>
          </li>
          <li>
            <button @click="toggleTheme" title="Changer de thème">
              <fa
                v-if="isMounted"
                :icon="colorMode.preference === 'dark' ? 'eye-slash' : 'eye'"
              />
              <fa v-else icon="eye" />
            </button>
          </li>
        </ul>
      </nav>
    </div>

    <div class="header__bottom">
      <button
        type="button"
        class="header__logout"
        @click="logout"
        title="Se déconnecter"
      >
        <fa icon="power-off" />
      </button>
    </div>
  </header>
</template>

<script setup lang="ts">
import { useRouter } from "vue-router";
import { useGlobalStore } from "~/stores/GlobalStore";

// ---------------------------- //
// ---------- STORE ----------- //
// ---------------------------- //

const store = useGlobalStore();
const { user: currentUser, currentDay } = storeToRefs(store);
const safeUser = computed(() => currentUser.value ?? { id: 0, username: "?" });

// ---------------------------- //
// ----------- NAV ------------ //
// ---------------------------- //

const links = [
  {
    label: "Calendrier",
    icon: "calendar-days",
    url: `/`,
  },
  {
    label: "Jour actuel",
    icon: "calendar-day",
    url: `/days/${currentDay.value}`,
    class: "--current-day",
  },
  {
    label: "Mes musiques",
    icon: "music",
    url: `/musics`,
    class: "add_music",
  },
  {
    label: "Mes musiques likées",
    icon: "heart",
    url: `/musics/likes`,
    class: "add_music",
  },
  {
    label: "Membres",
    icon: "user-group",
    url: `/users`,
  },
];

// ---------------------------- //
// ---------- THEME ----------- //
// ---------------------------- //

const colorMode = useColorMode();
const toggleTheme = () => {
  colorMode.preference = colorMode.preference === "dark" ? "light" : "dark";
};

// ---------------------------- //
// --------- LOGOUT ----------- //
// ---------------------------- //

const router = useRouter();
const logout = async () => {
  try {
    await store.logout();
    router.push("/auth");
  } catch (err) {
    console.error("Erreur lors de la déconnexion :", err);
  }
};

// ---------------------------- //
// ------- LIFE CYCLE --------- //
// ---------------------------- //

const isMounted = ref(false);

onMounted(() => {
  isMounted.value = true;
});
</script>
