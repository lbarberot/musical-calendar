<template>
  <div class="form-field" :class="class">
    <textarea
      v-if="type === 'textarea'"
      :id="id"
      :placeholder="label"
      :required="required"
      :disabled="disabled"
      :name="name"
      :maxlength="maxLength"
      :value="props.modelValue || value"
      @keyup="handleChange"
    ></textarea>
    <input
      v-else
      :id="id"
      :type="type"
      :value="props.modelValue || value"
      :placeholder="label"
      :required="required"
      :disabled="disabled"
      :name="name"
      :checked="checked"
      :maxlength="maxLength"
      @keyup="handleChange"
      :class="{ submit: type === 'submit' }"
      :autocomplete="autocomplete"
    />

    <label v-if="id" :for="id" :class="showLabel == true ? '' : ''">
      {{ label }}
    </label>
    <p v-if="type === 'textarea'" class="counter">
      {{ modelValue?.length }} / {{ maxLength }}
    </p>
    <p v-if="infosSup" class="form_infos_sup">{{ infosSup }}</p>
  </div>
</template>

<script setup lang="ts">
const props = defineProps({
  class: String,
  type: {
    type: String,
    required: true,
  },
  id: String,
  value: String,
  required: Boolean,
  disabled: Boolean,
  label: String,
  showLabel: Boolean,
  name: String,
  checked: Boolean,
  infosSup: String,
  maxLength: Number,
  modelValue: String,
  autocomplete: String,
});

const emit = defineEmits(["update:modelValue"]);
const handleChange = ($event: any) => {
  emit("update:modelValue", $event.target.value);
};
</script>
