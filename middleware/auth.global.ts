export default defineNuxtRouteMiddleware(async (to) => {
  const store = useGlobalStore();

  if (!store.user) {
    await store.initSession();
  }

  if (!store.user && to.path !== "/auth") {
    return navigateTo("/auth");
  }
});
