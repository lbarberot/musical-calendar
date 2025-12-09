import prisma from "~/server/utils/prisma";
import { requireUser } from "~/server/utils/session";

export default defineEventHandler(async (event) => {
  const user = await requireUser(event);

  // Récupérer les musiques likées avec leurs détails
  const likes = await prisma.like.findMany({
    where: { userId: user.id },
    include: {
      music: {
        include: {
          user: {
            select: {
              id: true,
              username: true,
            },
          },
        },
      },
    },
    orderBy: { createdAt: "desc" },
  });

  // Récupérer les highlights avec leurs détails
  const highlights = await prisma.highlight.findMany({
    where: { userId: user.id },
    include: {
      music: {
        include: {
          user: {
            select: {
              id: true,
              username: true,
            },
          },
        },
      },
    },
    orderBy: { createdAt: "desc" },
  });

  return {
    likes: likes.map((like) => ({
      id: like.id,
      createdAt: like.createdAt,
      music: like.music,
    })),
    highlights: highlights.map((highlight) => ({
      id: highlight.id,
      createdAt: highlight.createdAt,
      day: highlight.day,
      music: highlight.music,
    })),
  };
});
