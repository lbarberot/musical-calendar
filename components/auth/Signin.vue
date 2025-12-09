<template>
  <template v-if="successMessage">
    <p class="form_message --success">
      <fa icon="circle-check" />
      {{ successMessage }}
    </p>
  </template>
  <template v-else>
    <form @submit.prevent="register">
      <p v-if="errorMessage" class="form_message --error">
        <fa icon="circle-exclamation" />
        {{ errorMessage }}
      </p>

      <p v-if="confirmPassword && !isSamePassword" class="form_message --error">
        <fa icon="circle-exclamation" />
        Les deux mots de passe ne sont pas identiques.
      </p>

      <FormField
        type="text"
        id="createUsername"
        label="Pseudo"
        v-model="createUsername"
        :required="true"
        :max-length="12"
      />

      <div class="form-field">
        <input
          type="password"
          id="createPassword"
          required
          @keyup="checkPassword()"
          v-model="createPassword"
          placeholder="Mot de passe"
        />

        <label for="createPassword" class="showLabel"> Mot de passe </label>
      </div>

      <div class="form-field">
        <input
          type="password"
          id="confirmPassword"
          required
          @keyup="checkPassword()"
          v-model="confirmPassword"
          placeholder="Confirmer le mot de passe"
        />

        <label for="confirmPassword" class="showLabel">
          Confirmer le mot de passe
        </label>
      </div>

      <div class="grid">
        <FormField
          type="submit"
          value="Créer mon compte"
          class="submit_container"
          :disabled="!isFormValid"
        />

        <p class="separator">ou</p>

        <button class="button" type="button" @click="switchAuth()">
          Se connecter
        </button>
      </div>
    </form>
  </template>
</template>

<script setup lang="ts">
import { useGlobalStore } from "~/stores/GlobalStore";

// ---------------------------- //
// ---------- STORE ----------- //
// ---------------------------- //

const store = useGlobalStore();

// ---------------------------- //
// ------- SWITCH LOGIN ------- //
// ---------------------------- //

const emit = defineEmits(["switchAuth"]);
const switchAuth = () => {
  emit("switchAuth");
};

// ---------------------------- //
// ------ STATE MESSAGES ------ //
// ---------------------------- //

const errorMessage = ref("");
const successMessage = ref("");

// ---------------------------- //
// ---------- FIELDS ---------- //
// ---------------------------- //

const createUsername = ref("");
const createPassword = ref("");
const confirmPassword = ref("");

// ---------------------------- //
// ------- FORM VALIDITY ------ //
// ---------------------------- //

const isSamePassword = ref<boolean>(false);
const checkPassword = () => {
  if (createPassword.value !== confirmPassword.value) {
    isSamePassword.value = false;
  } else {
    isSamePassword.value = true;
  }
};

const isFormValid = computed(() => {
  if (
    !createPassword.value ||
    !confirmPassword.value ||
    !isSamePassword.value ||
    !createUsername.value
  ) {
    return false;
  } else {
    return true;
  }
});

// ---------------------------- //
// ------- REGISTRATION ------- //
// ---------------------------- //

const register = async () => {
  errorMessage.value = "";
  successMessage.value = "";

  try {
    console.log("Try : Register from Signin component");
    await store.register(createUsername.value, createPassword.value);
    await store.initSession();

    successMessage.value = "Votre compte a été créé avec succès.";

    setTimeout(() => {
      switchAuth();
    }, 2000);
  } catch (error: any) {
    console.error(error);
    errorMessage.value = `${error.message}`;
  }
};
</script>
