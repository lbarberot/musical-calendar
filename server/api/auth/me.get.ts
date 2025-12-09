import prisma from "~/server/utils/prisma";
import { requireUser } from "~/server/utils/session";

export default defineEventHandler(async (event) => {
  const user = await requireUser(event);

  const [likesGiven, likesReceived, highlightsReceived] = await Promise.all([
    prisma.like.count({
      where: { userId: user.id },
    }),
    prisma.like.count({
      where: {
        music: { userId: user.id },
      },
    }),
    prisma.highlight.count({
      where: {
        music: { userId: user.id },
      },
    }),
  ]);

  return {
    user: {
      ...user,
      totalLikesGiven: likesGiven,
      totalLikesReceived: likesReceived,
      totalHighlightsReceived: highlightsReceived,
    },
  };
});
