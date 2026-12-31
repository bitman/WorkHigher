<script setup lang="ts">
import { Quote, Star } from "lucide-vue-next";
import MotionReveal from "@/components/MotionReveal.vue";
import Card from "@/components/ui/Card.vue";
import CardContent from "@/components/ui/CardContent.vue";
import Avatar from "@/components/ui/Avatar.vue";
import { testimonials } from "@/data/testimonials";
</script>

<template>
  <section
    id="testimonials"
    class="py-14 bg-white relative overflow-hidden print:hidden"
  >
    <div
      class="absolute top-0 left-0 w-64 h-64 bg-primary/5 rounded-full -translate-x-1/2 -translate-y-1/2 blur-3xl"
    />
    <div
      class="absolute bottom-0 right-0 w-96 h-96 bg-secondary/10 rounded-full translate-x-1/3 translate-y-1/3 blur-3xl"
    />

    <div class="container mx-auto px-4 relative z-10">
      <div class="text-center mb-12">
        <MotionReveal :y="20" :duration="0.5">
          <h2
            class="text-3xl md:text-4xl font-heading font-bold text-slate-900 mb-4"
          >
            Stories of Strength &amp; Joy
          </h2>
          <p class="text-slate-700 max-w-2xl mx-auto text-lg leading-relaxed">
            Hear from our community members who are living active, independent
            lives with Freedom Flow Fitness.
          </p>
        </MotionReveal>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
        <MotionReveal
          v-for="(item, idx) in testimonials"
          :key="item.name"
          :y="30"
          :duration="0.5"
          :delay="idx * 0.1"
          class="h-full"
        >
          <Card
            class="h-full border border-slate-200/80 shadow-lg hover:shadow-xl transition-shadow duration-300 bg-slate-50/70 backdrop-blur-sm"
          >
            <CardContent class="p-8 flex flex-col h-full">
              <div class="mb-5 text-primary/25">
                <Quote class="w-10 h-10 fill-current" />
              </div>

              <p
                class="text-lg text-slate-800 mb-6 italic leading-relaxed flex-grow"
              >
                &ldquo;{{ item.text }}&rdquo;
              </p>

              <div
                class="flex items-center gap-4 mt-auto pt-6 border-t border-slate-200"
              >
                <Avatar
                  :src="item.image"
                  :alt="item.name"
                  :fallback="item.name.charAt(0)"
                  class="w-20 h-20 sm:w-24 sm:h-24 border-2 border-white ring-2 ring-primary/25 shadow-md"
                  fallback-class="bg-primary/10 text-primary text-xl font-bold"
                />
                <div class="space-y-1">
                  <h4 class="text-lg font-bold text-slate-900 leading-snug">
                    {{ item.name }}
                  </h4>
                  <p class="text-base text-slate-700 font-medium">
                    {{ item.subtitle }}
                  </p>
                  <div class="flex gap-1 pt-0.5" :aria-label="`${item.rating} out of 5 stars`">
                    <Star
                      v-for="n in item.rating"
                      :key="n"
                      class="w-4 h-4 fill-amber-400 text-amber-400"
                    />
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </MotionReveal>
      </div>
    </div>
  </section>
</template>
