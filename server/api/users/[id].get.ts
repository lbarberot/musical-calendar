import prisma from "~/server/utils/prisma";

export default defineEventHandler(async (event) => {
  const userId = parseInt(getRouterParam(event, "id") || "0");

  if (!userId) {
    throw createError({
      statusCode: 400,
      message: "ID utilisateur invalide",
    });
  }

  // Récupérer l'utilisateur avec toutes ses données
  const user = await prisma.user.findUnique({
    where: { id: userId },
    include: {
      musics: {
        include: {
          user: {
            select: {
              id: true,
              username: true,
            },
          },
        },
        orderBy: { day: "asc" },
      },
      likes: {
        include: {
          music: {
            include: {
              user: {
                select: {
                  username: true,
                },
              },
            },
          },
        },
        orderBy: { createdAt: "desc" },
      },
      highlights: {
        include: {
          music: {
            include: {
              user: {
                select: {
                  username: true,
                },
              },
            },
          },
        },
        orderBy: { createdAt: "desc" },
      },
    },
  });

  if (!user) {
    throw createError({
      statusCode: 404,
      message: "Utilisateur introuvable",
    });
  }

  // Calculer les statistiques
  const [likesGiven, likesReceivedAgg, highlightsGiven, highlightsReceivedAgg] =
    await Promise.all([
      prisma.like.count({ where: { userId: user.id } }),
      prisma.music.aggregate({
        where: { userId: user.id },
        _sum: { likesCount: true },
      }),
      prisma.highlight.count({ where: { userId: user.id } }),
      prisma.music.aggregate({
        where: { userId: user.id },
        _sum: { highlightsCount: true },
      }),
    ]);

  return {
    id: user.id,
    username: user.username,
    createdAt: user.createdAt.toISOString(),
    totalLikesGiven: likesGiven,
    totalLikesReceived: likesReceivedAgg._sum.likesCount ?? 0,
    totalHighlightsGiven: highlightsGiven,
    totalHighlightsReceived: highlightsReceivedAgg._sum.highlightsCount ?? 0,
    musics: user.musics.map((music) => ({
      ...music,
      createdAt: music.createdAt.toISOString(),
    })),
    likes: user.likes.map((like) => ({
      ...like,
      createdAt: like.createdAt.toISOString(),
    })),
    highlights: user.highlights.map((highlight) => ({
      ...highlight,
      createdAt: highlight.createdAt.toISOString(),
    })),
  };
});
