<script setup lang="ts">
import { ref, watch } from "vue";
import { cn } from "@/lib/utils";

const props = defineProps<{
  src: string;
  alt: string;
  fallback: string;
  class?: string;
  fallbackClass?: string;
}>();

const failed = ref(false);
watch(
  () => props.src,
  () => {
    failed.value = false;
  }
);
</script>

<template>
  <span
    data-slot="avatar"
    :class="
      cn('relative flex size-8 shrink-0 overflow-hidden rounded-full', props.class)
    "
  >
    <img
      v-if="!failed"
      data-slot="avatar-image"
      :src="src"
      :alt="alt"
      class="aspect-square size-full object-cover"
      @error="failed = true"
    />
    <span
      v-else
      data-slot="avatar-fallback"
      :class="
        cn(
          'bg-muted flex size-full items-center justify-center rounded-full',
          props.fallbackClass
        )
      "
    >
      {{ fallback }}
    </span>
  </span>
</template>
