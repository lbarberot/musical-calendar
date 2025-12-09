export default defineEventHandler(async (event) => {
  const q = getQuery(event).q as string;
  const config = useRuntimeConfig();
  const apiKey = config.youtubeApiKey;

  if (!q) return { items: [] };

  try {
    const res = await $fetch("https://www.googleapis.com/youtube/v3/search", {
      query: {
        key: apiKey,
        type: "video",
        part: "snippet",
        maxResults: 4,
        q,
      },
    });

    return res;
  } catch (err) {
    console.error("Erreur appel YouTube API :", err);
    return { items: [] };
  }
});
