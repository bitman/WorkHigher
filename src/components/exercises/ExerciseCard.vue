<script setup lang="ts">
import { ref } from "vue";
import { ChevronDown, ChevronUp, CircleAlert, Info } from "lucide-vue-next";
import Card from "@/components/ui/Card.vue";
import CardContent from "@/components/ui/CardContent.vue";
import Badge from "@/components/ui/Badge.vue";
import Button from "@/components/ui/Button.vue";
import type { Exercise } from "@/data/exercises";

const props = defineProps<Exercise>();
const expanded = ref(false);

const handleImageError = (event: Event) => {
  const img = event.target as HTMLImageElement;
  img.src = `https://placehold.co/600x400?text=${encodeURIComponent(props.title)}`;
};
</script>

<template>
  <Card
    class="overflow-hidden border-slate-200 shadow-sm hover:shadow-md transition-all duration-300 bg-white h-full flex flex-col"
  >
    <div class="relative aspect-video overflow-hidden bg-slate-100">
      <img
        :src="image"
        :alt="title"
        class="w-full h-full object-contain p-4 transition-transform duration-500 hover:scale-105"
        loading="lazy"
        @error="handleImageError"
      />
      <div class="absolute top-3 left-3 flex gap-2">
        <Badge
          variant="secondary"
          class="bg-white/95 backdrop-blur-sm text-primary shadow-sm text-base px-3 py-1 font-semibold"
        >
          {{ category }}
        </Badge>
      </div>
    </div>

    <CardContent class="p-6 flex-grow flex flex-col">
      <div class="flex justify-between items-start mb-2">
        <h3 class="text-xl font-heading font-bold text-slate-900 leading-snug">
          {{ title }}
        </h3>
      </div>

      <p class="text-slate-700 text-base mb-5 leading-relaxed">
        {{ description }}
      </p>

      <div class="mt-auto">
        <Button
          variant="ghost"
          size="default"
          class="w-full min-h-[44px] justify-between text-base text-primary hover:text-primary hover:bg-primary/10 group px-3"
          @click="expanded = !expanded"
        >
          <span class="font-semibold">
            {{ expanded ? "Show Less" : "View Instructions" }}
          </span>
          <ChevronUp
            v-if="expanded"
            class="w-5 h-5 transition-transform group-hover:-translate-y-0.5"
          />
          <ChevronDown
            v-else
            class="w-5 h-5 transition-transform group-hover:translate-y-0.5"
          />
        </Button>
      </div>
    </CardContent>

    <Transition
      enter-active-class="transition-all duration-300 ease-in-out overflow-hidden"
      leave-active-class="transition-all duration-300 ease-in-out overflow-hidden"
      enter-from-class="opacity-0 max-h-0"
      enter-to-class="opacity-100 max-h-[800px]"
      leave-from-class="opacity-100 max-h-[800px]"
      leave-to-class="opacity-0 max-h-0"
    >
      <div
        v-if="expanded"
        class="overflow-hidden bg-slate-50 border-t border-slate-200"
      >
        <div class="p-6 space-y-4">
          <div>
            <h4
              class="text-base font-bold text-slate-900 mb-2.5 flex items-center gap-2"
            >
              <Info class="w-5 h-5 text-primary shrink-0" />
              Instructions
            </h4>
            <ol
              class="list-decimal list-inside space-y-2 text-base text-slate-800 leading-relaxed marker:text-primary marker:font-semibold"
            >
              <li v-for="(step, idx) in instructions" :key="idx" class="pl-1">
                {{ step }}
              </li>
            </ol>
          </div>

          <div
            v-if="tips"
            class="bg-amber-50 border border-amber-200 rounded-lg p-3.5 text-base text-amber-950 flex gap-2.5 items-start leading-relaxed"
          >
            <CircleAlert class="w-5 h-5 text-amber-700 shrink-0 mt-0.5" />
            <p>{{ tips }}</p>
          </div>
        </div>
      </div>
    </Transition>
  </Card>
</template>
