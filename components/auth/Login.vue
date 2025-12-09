<template>
  <form @submit.prevent="login">
    <p class="form_message --error" v-if="errorMessage">
      <fa icon="circle-exclamation" />
      {{ errorMessage }}
    </p>

    <FormField
      type="text"
      id="username"
      label="Identifiant"
      v-model="username"
      :required="true"
    />

    <FormField
      type="password"
      id="password"
      label="Mot de passe"
      v-model="password"
      :autocomplete="`password`"
      :required="true"
    />

    <div class="grid">
      <FormField
        type="submit"
        value="Se connecter"
        class="submit_container"
        :disabled="!isFormValid"
      />

      <p class="separator">ou</p>

      <button class="button" type="button" @click="switchAuth()">
        Créer un compte !
      </button>
    </div>
  </form>
</template>

<script setup lang="ts">
import { useRouter } from "vue-router";
import { useGlobalStore } from "~/stores/GlobalStore";

// ---------------------------- //
// ---------- STORE ----------- //
// ---------------------------- //

const router = useRouter();
const store = useGlobalStore();

// ---------------------------- //
// ------- SWITCH LOGIN ------- //
// ---------------------------- //

const emit = defineEmits(["switchAuth"]);
const switchAuth = () => {
  emit("switchAuth");
};

// ---------------------------- //
// ---------- FIELDS ---------- //
// ---------------------------- //

const username = ref("");
const password = ref("");
const errorMessage = ref("");

// ---------------------------- //
// ------- FORM VALIDITY ------ //
// ---------------------------- //

const isFormValid = computed(() => {
  return username.value && password.value;
});

// ---------------------------- //
// -------- CONNEXION --------- //
// ---------------------------- //

const login = async () => {
  errorMessage.value = "";

  try {
    await store.login(username.value, password.value);
    await store.initSession();

    if (store.user?.id) {
      await nextTick();
      router.push("/");
    }
  } catch (err) {
    errorMessage.value = "Erreur lors de la connexion.";
    console.error(err);
  }
};
</script>
