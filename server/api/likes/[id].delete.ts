import prisma from "~/server/utils/prisma";
import { requireUser } from "~/server/utils/session";

export default defineEventHandler(async (event) => {
  const user = await requireUser(event);
  const id = Number(event.context.params?.id);

  if (isNaN(id)) {
    throw createError({ statusCode: 400, statusMessage: "ID invalide" });
  }

  const like = await prisma.like.findUnique({
    where: { id },
    include: { music: true },
  });

  if (!like || like.userId !== user.id) {
    throw createError({
      statusCode: 404,
      statusMessage: "Like introuvable ou non autorisé",
    });
  }

  await prisma.like.delete({ where: { id } });

  await prisma.music.update({
    where: { id: like.musicId },
    data: { likesCount: { decrement: 1 } },
  });

  return { success: true };
});
