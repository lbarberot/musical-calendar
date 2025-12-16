<template>
  <header class="header">
    <div class="active-element" />
    <div class="header-top">
      <nuxtLink
        class="avatar"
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

    <div class="header-main">
      <nav class="header-nav">
        <ul>
          <li v-for="link in links" class="header-item">
            <nuxtLink :to="link.url" :class="link.class" :title="link.label">
              <Icon :icon="`${link.icon}`" />

              <span class="act-background"></span>
            </nuxtLink>
          </li>
        </ul>
      </nav>
    </div>

    <ul class="header-bottom">
      <li class="header-item">
        <nuxtLink to="" class="" title="Aide">
          <Icon icon="question-circle-bold-duotone" />
        </nuxtLink>
      </li>
      <li class="header-item">
        <button @click="toggleTheme" title="Changer de thème">
          <Icon
            :icon="`${
              colorMode.preference === 'light'
                ? 'moon-bold-duotone'
                : 'sun-bold-duotone'
            }`"
          />
        </button>
      </li>
      <li class="header-item">
        <button
          type="button"
          class="header-logout"
          @click="logout"
          title="Se déconnecter"
        >
          <Icon icon="power-bold-duotone" />
        </button>
      </li>
    </ul>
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
    label: "Dashboard",
    icon: "widget-add-bold-duotone",
    url: `/`,
  },
  {
    label: "Calendrier",
    icon: "calendar-bold-duotone",
    url: `/calendar`,
  },
  {
    label: "Jour actuel",
    icon: "calendar-mark-bold-duotone",
    url: `/days/${currentDay.value}`,
    class: "--current-day",
  },
  {
    label: "Mes musiques",
    icon: "music-notes-bold-duotone",
    url: `/musics`,
    class: "add_music",
  },
  {
    label: "Mes musiques likées",
    icon: "bookmark-bold-duotone",
    url: `/musics/likes`,
    class: "add_music",
  },
  {
    label: "Membres",
    icon: "users-group-rounded-bold-duotone",
    url: `/users`,
  },
  {
    label: "Classement",
    icon: "ranking-bold-duotone",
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
