import prisma from "~/server/utils/prisma";
import { requireUser } from "~/server/utils/session";

export default defineEventHandler(async (event) => {
  const user = await requireUser(event);
  const musicId = Number(getQuery(event).musicId);

  if (!musicId) {
    throw createError({ statusCode: 400, statusMessage: "musicId manquant" });
  }

  const existing = await prisma.like.findUnique({
    where: {
      userId_musicId: {
        userId: user.id,
        musicId,
      },
    },
  });

  return { liked: !!existing };
});
