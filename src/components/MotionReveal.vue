<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from "vue";

const props = withDefaults(
  defineProps<{
    y?: number;
    duration?: number;
    delay?: number;
    immediate?: boolean;
  }>(),
  {
    y: 20,
    duration: 0.5,
    delay: 0,
    immediate: false,
  }
);

const elRef = ref<HTMLElement | null>(null);
const visible = ref(false);
let observer: IntersectionObserver | null = null;

onMounted(() => {
  if (props.immediate) {
    requestAnimationFrame(() => {
      visible.value = true;
    });
    return;
  }

  if (typeof IntersectionObserver === "undefined" || !elRef.value) {
    visible.value = true;
    return;
  }

  observer = new IntersectionObserver(
    (entries) => {
      if (entries.some((entry) => entry.isIntersecting)) {
        visible.value = true;
        observer?.disconnect();
        observer = null;
      }
    },
    { threshold: 0.05 }
  );

  observer.observe(elRef.value);
});

onBeforeUnmount(() => {
  observer?.disconnect();
});
</script>

<template>
  <div
    ref="elRef"
    :style="{
      opacity: visible ? 1 : 0,
      transform: visible ? 'translateY(0px)' : `translateY(${props.y}px)`,
      transition: `opacity ${props.duration}s cubic-bezier(0.22, 1, 0.36, 1) ${props.delay}s, transform ${props.duration}s cubic-bezier(0.22, 1, 0.36, 1) ${props.delay}s`,
    }"
  >
    <slot />
  </div>
</template>
