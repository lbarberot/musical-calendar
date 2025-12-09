export const useAuth = (event: H3Event) => {
  if (!event.context.user) {
    throw createError({ statusCode: 401, statusMessage: "Unauthorized" });
  }

  return event.context.user as { id: number; username: string };
};
