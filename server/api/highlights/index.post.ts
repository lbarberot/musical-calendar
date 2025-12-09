import { readBody } from "h3";
import prisma from "~/server/utils/prisma";
import { requireUser } from "~/server/utils/session";

export default defineEventHandler(async (event) => {
  const user = await requireUser(event);
  const body = await readBody<{ musicId: number }>(event);

  if (!body.musicId) {
    throw createError({ statusCode: 400, statusMessage: "musicId requis" });
  }

  const music = await prisma.music.findUnique({
    where: { id: body.musicId },
    select: { id: true, day: true },
  });

  if (!music) {
    throw createError({
      statusCode: 404,
      statusMessage: "Musique introuvable",
    });
  }

  const existing = await prisma.highlight.findUnique({
    where: {
      userId_day: {
        userId: user.id,
        day: music.day,
      },
    },
    select: {
      id: true,
      musicId: true,
    },
  });

  // S'il y avait déjà un highlight pour ce jour
  if (existing) {
    await prisma.highlight.delete({
      where: { id: existing.id },
    });

    await prisma.music.update({
      where: { id: existing.musicId },
      data: { highlightsCount: { decrement: 1 } },
    });
  }

  // Si on cliquait sur le même (toggle OFF)
  if (existing?.musicId === music.id) {
    return { highlighted: false };
  }

  // Sinon : nouveau highlight
  await prisma.highlight.create({
    data: {
      userId: user.id,
      musicId: music.id,
      day: music.day,
    },
  });

  await prisma.music.update({
    where: { id: music.id },
    data: { highlightsCount: { increment: 1 } },
  });

  return { highlighted: true };
});
