<script setup lang="ts">
import { CircleCheck, Printer } from "lucide-vue-next";
import Button from "@/components/ui/Button.vue";

const weeklyRows = [
  { day: "Monday", focus: "Strength & Balance" },
  { day: "Tuesday", focus: "Flexibility & Sitting" },
  { day: "Wednesday", focus: "Core Strength" },
  { day: "Thursday", focus: "Legs & Balance" },
  { day: "Friday", focus: "Tai Chi & Balance" },
  { day: "Saturday", focus: "Mixed Exercises" },
  { day: "Sunday", focus: "Rest & Relax" },
];

const printLog = () => {
  window.print();
};
</script>

<template>
  <section id="progress" class="py-12 bg-white print:py-0">
    <div class="container mx-auto px-4 print:px-0 print:max-w-none">
      <div class="text-center mb-10 print:hidden">
        <h2 class="text-3xl md:text-4xl font-heading font-bold text-slate-900 mb-4">
          Track Your Progress
        </h2>
        <p class="text-lg text-slate-700 max-w-2xl mx-auto mb-7 leading-relaxed">
          Keep track of your daily exercises to stay motivated and monitor your
          improvement. Print this log and tick off each day you complete your
          routine.
        </p>
        <Button
          size="lg"
          class="gap-2.5 rounded-full min-h-[48px] px-7 text-base font-semibold"
          @click="printLog"
        >
          <Printer class="w-5 h-5" />
          Print Weekly Log
        </Button>
      </div>

      <div
        class="max-w-4xl mx-auto bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden print:max-w-none print:rounded-xl print:shadow-none print:border-2 print:border-slate-900"
      >
        <div
          class="p-6 bg-slate-50 border-b border-slate-200 print:p-5 print:bg-white print:border-b-2 print:border-slate-900"
        >
          <p
            class="hidden print:block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1"
          >
            Freedom Flow Fitness &middot; Sue Gowen &middot; 07837 875955 &middot; sue@freedomflow.uk
          </p>
          <div class="flex flex-wrap justify-between items-baseline gap-4">
            <h3 class="text-xl font-bold text-slate-900 print:text-2xl">
              Weekly Exercise Log
            </h3>
            <div
              class="text-base text-slate-700 whitespace-nowrap print:text-sm print:text-slate-900 print:font-medium"
            >
              Week of: _________________
            </div>
          </div>
        </div>

        <div class="overflow-x-auto print:overflow-visible">
          <table class="w-full text-left border-collapse text-base">
            <thead>
              <tr class="bg-slate-50/80 print:bg-slate-100">
                <th
                  class="p-4 border-b border-r border-slate-200 font-semibold text-slate-900 w-36 print:p-3 print:border-slate-900 print:text-slate-900"
                >
                  Day
                </th>
                <th
                  class="p-4 border-b border-r border-slate-200 font-semibold text-slate-900 print:p-3 print:border-slate-900 print:text-slate-900 print:w-44"
                >
                  Focus
                </th>
                <th
                  class="p-4 border-b border-r border-slate-200 font-semibold text-slate-900 w-28 text-center print:p-3 print:border-slate-900 print:text-slate-900"
                >
                  Completed
                </th>
                <th
                  class="p-4 border-b border-slate-200 font-semibold text-slate-900 print:p-3 print:border-slate-900 print:text-slate-900"
                >
                  Notes / How did you feel?
                </th>
              </tr>
            </thead>
            <tbody>
              <tr
                v-for="row in weeklyRows"
                :key="row.day"
                class="border-b border-slate-200 last:border-0 print:border-slate-900"
              >
                <td
                  class="p-4 border-r border-slate-200 font-semibold text-slate-900 print:p-3.5 print:border-slate-900"
                >
                  {{ row.day }}
                </td>
                <td
                  class="p-4 border-r border-slate-200 text-slate-800 print:p-3.5 print:border-slate-900 print:text-slate-900"
                >
                  {{ row.focus }}
                </td>
                <td
                  class="p-4 border-r border-slate-200 text-center print:p-3.5 print:border-slate-900"
                >
                  <div
                    class="w-6 h-6 border-2 border-slate-400 rounded mx-auto print:border-slate-900"
                  />
                </td>
                <td
                  class="p-4 text-slate-600 italic print:p-3.5 print:not-italic print:text-slate-900"
                >
                  <span class="print:hidden">
                    ______________________________
                  </span>
                  <div
                    class="hidden print:block border-b border-slate-400 h-5 w-full"
                  />
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        <div
          class="p-6 bg-slate-50 border-t border-slate-200 print:p-5 print:bg-white print:border-t-2 print:border-slate-900"
        >
          <div class="flex items-start gap-3">
            <CircleCheck
              class="w-5 h-5 text-primary mt-0.5 shrink-0 print:text-slate-900"
            />
            <div>
              <h4 class="font-semibold text-slate-900 text-base mb-1 print:text-sm">
                Weekly Goal
              </h4>
              <p class="text-base text-slate-700 print:text-sm print:text-slate-900">
                Aim to complete at least 150 minutes of moderate activity this
                week. Listen to your body and stay hydrated!
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
