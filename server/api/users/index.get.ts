import prisma from "~/server/utils/prisma";
import type { User } from "~/types/User";

export default defineEventHandler(async (): Promise<{ users: User[] }> => {
  const users = await prisma.user.findMany({
    orderBy: { id: "asc" },
  });

  // Calculer les statistiques pour chaque utilisateur
  const usersWithStats = await Promise.all(
    users.map(async (user) => {
      const [
        likesGiven,
        likesReceivedAgg,
        highlightsGiven,
        highlightsReceivedAgg,
      ] = await Promise.all([
        // Likes donnés par cet utilisateur
        prisma.like.count({ where: { userId: user.id } }),

        // Likes reçus sur les musiques de cet utilisateur
        prisma.music.aggregate({
          where: { userId: user.id },
          _sum: { likesCount: true },
        }),

        // Highlights donnés par cet utilisateur
        prisma.highlight.count({ where: { userId: user.id } }),

        // Highlights reçus sur les musiques de cet utilisateur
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
        totalHighlightsReceived:
          highlightsReceivedAgg._sum.highlightsCount ?? 0,
      };
    })
  );

  return { users: usersWithStats };
});
