<script setup lang="ts">
import { computed, inject, type Ref } from "vue";
import { cn } from "@/lib/utils";

const props = defineProps<{
  value: string;
  class?: string;
}>();

const activeValue = inject<Ref<string>>("tabs-value");
const isActive = computed(() => activeValue?.value === props.value);
</script>

<template>
  <div
    v-if="isActive"
    role="tabpanel"
    data-slot="tabs-content"
    :data-state="isActive ? 'active' : 'inactive'"
    :class="cn('flex-1 outline-none', props.class)"
  >
    <slot />
  </div>
</template>
