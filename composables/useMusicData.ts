import { ref } from "vue";

export function useMusicData() {
  const data = ref<any[]>([]);
  const error = ref<string | null>(null);
  const isLoading = ref(false);

  const fetchMusicData = async () => {
    isLoading.value = true;
    try {
      const response = await fetch(
        "https://calendrier-musical-2024.alwaysdata.net/api/music"
      );
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      const jsonData = await response.json();
      data.value = jsonData;
    } catch (err) {
      error.value = (err as Error).message;
    } finally {
      isLoading.value = false;
    }
  };

  return { data, error, isLoading, fetchMusicData };
}
