export default defineEventHandler((event) => {
  deleteCookie(event, "session_token");

  return { message: "Logged out" };
});
