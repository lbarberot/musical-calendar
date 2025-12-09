<template>
  <div class="dropdown" ref="dropdownRef">
    <button
      type="button"
      class="dropdown__trigger"
      @click="toggleDropdown"
      :aria-expanded="isOpen"
      aria-haspopup="listbox"
    >
      <span class="dropdown__label">{{ selectedLabel }}</span>
      <fa :icon="isOpen ? 'chevron-up' : 'chevron-down'" />
    </button>

    <transition name="dropdown-fade">
      <ul v-if="isOpen" class="dropdown__menu" role="listbox">
        <li
          v-for="option in options"
          :key="option.value"
          class="dropdown__item"
          :class="{ '--active': modelValue === option.value }"
          role="option"
          :aria-selected="modelValue === option.value"
          @click="selectOption(option.value)"
        >
          {{ option.label }}
        </li>
      </ul>
    </transition>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, onBeforeUnmount } from "vue";

type DropdownOption = {
  value: string;
  label: string;
};

interface Props {
  modelValue: string;
  options: DropdownOption[];
}

const props = defineProps<Props>();
const emit = defineEmits<{
  "update:modelValue": [value: string];
}>();

const isOpen = ref(false);
const dropdownRef = ref<HTMLElement | null>(null);

const selectedLabel = computed(() => {
  const selected = props.options.find((opt) => opt.value === props.modelValue);
  return selected?.label || "";
});

const toggleDropdown = () => {
  isOpen.value = !isOpen.value;
};

const selectOption = (value: string) => {
  emit("update:modelValue", value);
  isOpen.value = false;
};

const handleClickOutside = (event: MouseEvent) => {
  if (dropdownRef.value && !dropdownRef.value.contains(event.target as Node)) {
    isOpen.value = false;
  }
};

onMounted(() => {
  document.addEventListener("click", handleClickOutside);
});

onBeforeUnmount(() => {
  document.removeEventListener("click", handleClickOutside);
});
</script>
