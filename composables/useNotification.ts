// -------------------------------- //
// -------- useNotification ------- //
// -------------------------------- //

import { ref, computed } from "vue";

const message = ref("");
const type = ref<"success" | "error" | "warning" | "">("");
const visible = ref(false);

let timeout: ReturnType<typeof setTimeout>;

export const useNotification = () => {
  const notify = (
    notifType: typeof type.value,
    notifMessage: string,
    delay = 3000
  ) => {
    type.value = notifType;
    message.value = notifMessage;
    visible.value = true;

    clearTimeout(timeout);
    timeout = setTimeout(() => {
      visible.value = false;
    }, delay);
  };

  const isVisible = computed(() => visible.value);
  const currentClass = computed(() => (type.value ? `--${type.value}` : ""));

  return {
    notify,
    message,
    isVisible,
    currentClass,
  };
};
