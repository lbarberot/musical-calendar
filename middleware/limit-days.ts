import { useGlobalStore } from "~/stores/GlobalStore";

export default defineNuxtRouteMiddleware((to) => {
  const store = useGlobalStore();
  const { currentDay } = storeToRefs(store);
  const dayRequested = Number(to.params.id);

  if (
    dayRequested > currentDay.value ||
    dayRequested < 1 ||
    isNaN(dayRequested)
  ) {
    return navigateTo(`/days/${currentDay.value}`);
  }
});
