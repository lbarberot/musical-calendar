// // plugins/init-auth.ts
// export default defineNuxtPlugin(async (nuxtApp) => {
//   const auth = useAuth();

//   if (process.client && !auth.user.value) {
//     await auth.fetchSession();
//   }
// });
