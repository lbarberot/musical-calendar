import prisma from "~/server/utils/prisma";
import { getUserFromSession } from "~/server/utils/session";

export default defineEventHandler(async (event) => {
  // Utiliser getUserFromSession au lieu de requireUser pour éviter la redirection
  const user = await getUserFromSession(event);

  if (!user) {
    // Retourner highlighted: false au lieu de rediriger
    return { highlighted: false };
  }

  const musicId = Number(getQuery(event).musicId);

  if (!musicId) {
    throw createError({ statusCode: 400, statusMessage: "musicId requis" });
  }

  const highlight = await prisma.highlight.findFirst({
    where: {
      userId: user.id,
      musicId,
    },
  });

  return { highlighted: !!highlight };
});
