<template>
  <div class="auth">
    <div class="auth__container glass">
      <h1 class="h1">{{ authTitle }}</h1>

      <AuthLogin v-if="isMounted && isLogin" @switchAuth="switchAuth()" />
      <AuthSignin v-if="isMounted && !isLogin" @switchAuth="switchAuth()" />
    </div>
  </div>
</template>

<script setup lang="ts">
import { useRouter } from "vue-router";
import { useGlobalStore } from "~/stores/GlobalStore";

// ---------------------------- //
// ---------- STORE ----------- //
// ---------------------------- //

const store = useGlobalStore();

// ---------------------------- //
// ---------- GLOBAL ---------- //
// ---------------------------- //

useHead({
  htmlAttrs: {
    id: "auth",
  },
});

definePageMeta({
  layout: "auth-layout",
});

// ---------------------------- //
// ---------- STORE ----------- //
// ---------------------------- //

const isLogin = ref(true);
const authTitle = computed(() =>
  isLogin.value ? "Se connecter" : "Créer un compte"
);
const switchAuth = () => {
  isLogin.value = !isLogin.value;
};

// ---------------------------- //
// ------- REDIRECTIONS ------- //
// ---------------------------- //

const router = useRouter();
const isMounted = ref(false);

onMounted(() => {
  if (store.user) {
    router.push("/");
  }
  isMounted.value = true;
});

watch(
  () => store.user,
  (newUser) => {
    if (newUser) {
      router.push("/");
    }
  }
);
</script>
