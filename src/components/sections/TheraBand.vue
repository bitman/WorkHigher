<script setup lang="ts">
import { CircleAlert, Repeat, ShieldCheck } from "lucide-vue-next";
import MotionReveal from "@/components/MotionReveal.vue";
import { theraBandExercises } from "@/data/theraband";
</script>

<template>
  <section id="theraband" class="py-14 bg-slate-50/80 print:hidden">
    <div class="container mx-auto px-4">
      <div class="text-center mb-10">
        <MotionReveal :y="16" :duration="0.45">
          <h2
            class="text-3xl md:text-4xl font-heading font-bold text-slate-900 mb-4"
          >
            TheraBand Exercises
          </h2>
          <p class="text-lg text-slate-700 max-w-2xl mx-auto leading-relaxed">
            Four gentle seated exercises using a resistance band, to help build
            muscle strength. All of them can be done sitting on a sturdy chair.
          </p>
        </MotionReveal>
      </div>

      <div class="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-6">
        <MotionReveal
          v-for="(exercise, idx) in theraBandExercises"
          :key="exercise.title"
          :y="20"
          :duration="0.45"
          :delay="idx * 0.08"
          class="h-full"
        >
          <article
            class="h-full bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden flex flex-col"
          >
            <div class="aspect-[4/3] bg-slate-100 overflow-hidden">
              <img
                :src="exercise.image"
                :alt="exercise.alt"
                class="w-full h-full object-contain"
                loading="lazy"
                width="960"
                height="720"
              />
            </div>

            <div class="p-6 flex flex-col flex-grow">
              <h3
                class="text-2xl font-heading font-bold text-slate-900 mb-4 leading-snug"
              >
                {{ exercise.title }}
              </h3>

              <ol
                class="list-decimal pl-6 space-y-2.5 text-lg text-slate-800 leading-relaxed marker:text-primary marker:font-semibold"
              >
                <li v-for="(step, i) in exercise.steps" :key="i" class="pl-1">
                  {{ step }}
                </li>
              </ol>

              <p
                class="mt-5 inline-flex items-center gap-2 self-start rounded-full bg-blue-100 text-blue-900 px-4 py-1.5 text-lg font-semibold"
              >
                <Repeat class="w-5 h-5 shrink-0" />
                {{ exercise.reps }}
              </p>

              <div
                class="mt-4 bg-amber-50 border border-amber-200 rounded-lg p-3.5 text-lg text-amber-950 flex gap-2.5 items-start leading-relaxed"
              >
                <CircleAlert class="w-5 h-5 text-amber-700 shrink-0 mt-1" />
                <p>
                  <span class="font-semibold">Tip:</span> {{ exercise.tip }}
                </p>
              </div>
            </div>
          </article>
        </MotionReveal>
      </div>

      <div
        class="max-w-6xl mx-auto mt-8 bg-blue-50 rounded-2xl border border-blue-200/80 p-6 md:p-8 flex flex-col md:flex-row gap-5 items-start"
      >
        <div class="bg-white p-3 rounded-xl shadow-sm shrink-0">
          <ShieldCheck class="w-9 h-9 text-primary" />
        </div>
        <div>
          <h3 class="text-xl md:text-2xl font-heading font-bold text-slate-900 mb-3">
            Staying safe with your band
          </h3>
          <ul class="space-y-2.5 text-lg text-slate-800 leading-relaxed">
            <li class="flex items-start gap-3">
              <span class="w-2 h-2 rounded-full bg-primary mt-3 shrink-0" />
              <span>Check your band for nicks or tears before each use.</span>
            </li>
            <li class="flex items-start gap-3">
              <span class="w-2 h-2 rounded-full bg-primary mt-3 shrink-0" />
              <span>Keep every movement slow and controlled, and breathe normally.</span>
            </li>
            <li class="flex items-start gap-3">
              <span class="w-2 h-2 rounded-full bg-primary mt-3 shrink-0" />
              <span>Stop if you feel any pain, dizziness or shortness of breath.</span>
            </li>
            <li class="flex items-start gap-3">
              <span class="w-2 h-2 rounded-full bg-primary mt-3 shrink-0" />
              <span>If you are unsure whether these exercises are right for you, check with your GP or physiotherapist first.</span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  </section>
</template>
