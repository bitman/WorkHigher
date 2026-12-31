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
    class="overflow-hidden border-border/50 shadow-sm hover:shadow-md transition-all duration-300 bg-white h-full flex flex-col"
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
          class="bg-white/90 backdrop-blur-sm text-primary shadow-sm font-medium"
        >
          {{ category }}
        </Badge>
      </div>
    </div>

    <CardContent class="p-5 flex-grow flex flex-col">
      <div class="flex justify-between items-start mb-2">
        <h3 class="text-lg font-heading font-bold text-slate-800 leading-tight">
          {{ title }}
        </h3>
      </div>

      <p class="text-slate-600 text-sm mb-4 line-clamp-2">
        {{ description }}
      </p>

      <div class="mt-auto">
        <Button
          variant="ghost"
          size="sm"
          class="w-full justify-between text-primary hover:text-primary hover:bg-primary/5 group"
          @click="expanded = !expanded"
        >
          <span class="font-medium">
            {{ expanded ? "Show Less" : "View Instructions" }}
          </span>
          <ChevronUp
            v-if="expanded"
            class="w-4 h-4 transition-transform group-hover:-translate-y-0.5"
          />
          <ChevronDown
            v-else
            class="w-4 h-4 transition-transform group-hover:translate-y-0.5"
          />
        </Button>
      </div>
    </CardContent>

    <Transition
      enter-active-class="transition-all duration-300 ease-in-out overflow-hidden"
      leave-active-class="transition-all duration-300 ease-in-out overflow-hidden"
      enter-from-class="opacity-0 max-h-0"
      enter-to-class="opacity-100 max-h-[600px]"
      leave-from-class="opacity-100 max-h-[600px]"
      leave-to-class="opacity-0 max-h-0"
    >
      <div
        v-if="expanded"
        class="overflow-hidden bg-slate-50 border-t border-slate-100"
      >
        <div class="p-5 space-y-4">
          <div>
            <h4 class="text-sm font-bold text-slate-900 mb-2 flex items-center gap-2">
              <Info class="w-4 h-4 text-primary" />
              Instructions
            </h4>
            <ol
              class="list-decimal list-inside space-y-1.5 text-sm text-slate-700 marker:text-primary/70 marker:font-medium"
            >
              <li v-for="(step, idx) in instructions" :key="idx" class="pl-1">
                {{ step }}
              </li>
            </ol>
          </div>

          <div
            v-if="tips"
            class="bg-amber-50 border border-amber-100 rounded-lg p-3 text-sm text-amber-800 flex gap-2 items-start"
          >
            <CircleAlert class="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
            <p>{{ tips }}</p>
          </div>
        </div>
      </div>
    </Transition>
  </Card>
</template>
