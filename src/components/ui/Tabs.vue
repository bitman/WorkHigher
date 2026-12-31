<script setup lang="ts">
import { provide, toRef } from "vue";
import { cn } from "@/lib/utils";

const props = defineProps<{
  modelValue: string;
  class?: string;
}>();

const emit = defineEmits<{
  "update:modelValue": [value: string];
}>();

provide("tabs-value", toRef(props, "modelValue"));
provide("tabs-set-value", (val: string) => emit("update:modelValue", val));
</script>

<template>
  <div data-slot="tabs" :class="cn('flex flex-col gap-2', props.class)">
    <slot />
  </div>
</template>
