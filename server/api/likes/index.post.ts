import { readBody } from "h3";
import prisma from "~/server/utils/prisma";
import { requireUser } from "~/server/utils/session";

export default defineEventHandler(async (event) => {
  const user = await requireUser(event);
  const body = await readBody<{ musicId: number }>(event);

  if (!body.musicId || typeof body.musicId !== "number") {
    throw createError({
      statusCode: 400,
      statusMessage: "musicId invalide ou manquant",
    });
  }

  const existing = await prisma.like.findUnique({
    where: {
      userId_musicId: {
        userId: user.id,
        musicId: body.musicId,
      },
    },
  });

  if (existing) {
    await prisma.like.delete({ where: { id: existing.id } });
    await prisma.music.update({
      where: { id: body.musicId },
      data: { likesCount: { decrement: 1 } },
    });
    return { liked: false };
  } else {
    await prisma.like.create({
      data: {
        userId: user.id,
        musicId: body.musicId,
      },
    });
    await prisma.music.update({
      where: { id: body.musicId },
      data: { likesCount: { increment: 1 } },
    });
    return { liked: true };
  }
});
