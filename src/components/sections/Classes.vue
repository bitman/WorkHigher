<script setup lang="ts">
import { Clock, Coffee, Download, Mail, MapPin, Phone } from "lucide-vue-next";
import MotionReveal from "@/components/MotionReveal.vue";
import { classScheduleByDay } from "@/data/classes";
</script>

<template>
  <section id="classes" class="py-14 bg-slate-50/80 print:hidden">
    <div class="container mx-auto px-4">
      <div class="text-center mb-10">
        <MotionReveal :y="16" :duration="0.45">
          <h2
            class="text-3xl md:text-4xl font-heading font-bold text-slate-900 mb-4"
          >
            Local Weekly Classes
          </h2>
          <p class="text-lg text-slate-700 max-w-2xl mx-auto leading-relaxed">
            Friendly Strength &amp; Balance and Tai Chi classes across
            Kidderminster, Stourport, Blakedown, and Cookley. All exercises are
            adaptable for all abilities, and every class is
            <strong class="font-semibold text-slate-900">£5</strong>.
          </p>
        </MotionReveal>
      </div>

      <div class="max-w-5xl mx-auto space-y-6">
        <div
          v-for="group in classScheduleByDay"
          :key="group.day"
          class="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden"
        >
          <div
            class="bg-blue-50/80 border-b border-slate-200 px-6 py-3.5 flex items-center justify-between"
          >
            <h3 class="text-xl font-heading font-bold text-slate-900">
              {{ group.day }}
            </h3>
            <span class="text-base font-medium text-slate-700">
              {{ group.sessions.length }}
              {{ group.sessions.length === 1 ? "class" : "classes" }}
            </span>
          </div>

          <ul class="divide-y divide-slate-200">
            <li
              v-for="session in group.sessions"
              :key="session.day + session.time + session.location"
              class="px-6 py-4 flex flex-col md:flex-row md:items-center md:justify-between gap-3"
            >
              <div class="space-y-1.5">
                <div class="flex flex-wrap items-center gap-2.5">
                  <span
                    :class="[
                      'inline-flex items-center rounded-full px-3 py-1 text-base font-semibold',
                      session.type === 'Tai Chi'
                        ? 'bg-teal-100 text-teal-800'
                        : 'bg-blue-100 text-blue-800',
                    ]"
                  >
                    {{ session.type }}
                  </span>
                  <span
                    v-if="session.includesRefreshments"
                    class="inline-flex items-center gap-1.5 rounded-full bg-amber-100 text-amber-900 px-3 py-1 text-base font-medium"
                  >
                    <Coffee class="w-4 h-4 shrink-0" />
                    Includes refreshments
                  </span>
                </div>

                <p
                  class="text-lg font-semibold text-slate-900 flex items-start gap-2"
                >
                  <MapPin class="w-5 h-5 text-primary shrink-0 mt-1" />
                  <span>{{ session.location }}</span>
                </p>
              </div>

              <div
                class="flex flex-wrap items-center gap-4 md:gap-6 md:justify-end shrink-0"
              >
                <span
                  class="inline-flex items-center gap-2 text-lg font-medium text-slate-800"
                >
                  <Clock class="w-5 h-5 text-slate-600 shrink-0" />
                  {{ session.time }}
                </span>
                <span
                  class="inline-flex items-center justify-center rounded-xl bg-slate-100 border border-slate-200 px-4 py-1.5 text-lg font-bold text-slate-900 min-w-[64px]"
                >
                  {{ session.price }}{{ session.includesRefreshments ? "*" : "" }}
                </span>
              </div>
            </li>
          </ul>
        </div>
      </div>

      <div
        class="max-w-5xl mx-auto mt-8 bg-white rounded-2xl border border-slate-200 p-6 md:p-8 shadow-sm flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6"
      >
        <div class="space-y-1.5">
          <p class="text-base text-slate-700">
            <strong class="font-semibold text-slate-900">*</strong> Marked
            classes include refreshments. All exercises adaptable for all
            abilities.
          </p>
          <p class="text-lg text-slate-800">
            To enquire about a class, contact Sue by phone or email:
          </p>
        </div>

        <div class="flex flex-wrap items-center gap-3 shrink-0">
          <a
            href="tel:07837875955"
            class="inline-flex items-center justify-center gap-2 rounded-full bg-primary text-primary-foreground hover:bg-primary/90 font-semibold text-base px-5 min-h-[48px] shadow-sm transition-colors"
          >
            <Phone class="w-5 h-5 shrink-0" />
            <span>07837 875955</span>
          </a>
          <a
            href="mailto:sue@freedomflow.uk"
            class="inline-flex items-center justify-center gap-2 rounded-full bg-white text-slate-900 border border-slate-300 hover:bg-slate-50 font-semibold text-base px-5 min-h-[48px] transition-colors"
          >
            <Mail class="w-5 h-5 text-primary shrink-0" />
            <span>sue@freedomflow.uk</span>
          </a>
          <a
            href="./latest-class-info.pdf"
            target="_blank"
            rel="noopener noreferrer"
            class="inline-flex items-center justify-center gap-2 rounded-full bg-blue-50 text-primary border border-blue-200 hover:bg-blue-100 font-semibold text-base px-5 min-h-[48px] transition-colors"
          >
            <Download class="w-5 h-5 shrink-0" />
            <span>Download Timetable (PDF)</span>
          </a>
        </div>
      </div>
    </div>
  </section>
</template>
