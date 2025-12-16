// -------------------------------- //
// ---------- Global Store -------- //
// -------------------------------- //

import { defineStore } from "pinia";
import icons from "~/api/data/icons.json";
import type { User } from "~/types/User";

export const useGlobalStore = defineStore("global", () => {
  // -------------------------------- //
  // ------------ State ------------- //
  // -------------------------------- //

  const user = ref<User | null>(null);
  const isAuthenticated = computed(() => !!user.value);

  const currentDay = ref<number>(13);
  const totalDays = ref(icons);

  // -------------------------------- //
  // ------------ Auth -------------- //
  // -------------------------------- //

  const initSession = async () => {
    try {
      const res = await $fetch<{ user: User }>("/api/auth/me");
      user.value = res.user;
    } catch (e) {
      user.value = null;
    }
  };

  const register = async (username: string, password: string) => {
    console.log("Register function from Global Store");

    await $fetch("/api/auth/register", {
      method: "POST",
      body: { username, password },
      credentials: "include",
    });
  };

  const login = async (username: string, password: string) => {
    await $fetch("/api/auth/login", {
      method: "POST",
      body: { username, password },
      credentials: "include",
    });

    await initSession();
  };

  const logout = async () => {
    await $fetch("/api/auth/logout", {
      method: "POST",
      credentials: "include",
    });
    user.value = null;
  };

  return {
    user,
    isAuthenticated,
    currentDay,
    totalDays,

    // Auth
    initSession,
    register,
    login,
    logout,
  };
});
