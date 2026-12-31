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
  <section id="progress" class="py-16 bg-white print:py-0">
    <div class="container mx-auto px-4 print:px-0 print:max-w-none">
      <div class="text-center mb-12 print:hidden">
        <h2 class="text-3xl font-heading font-bold text-slate-900 mb-4">
          Track Your Progress
        </h2>
        <p class="text-slate-600 max-w-2xl mx-auto mb-8">
          Keep track of your daily exercises to stay motivated and monitor your
          improvement. Print this log and check off each day you complete your
          routine.
        </p>
        <Button class="gap-2 rounded-full" @click="printLog">
          <Printer class="w-4 h-4" />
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
            Freedom Flow Fitness &middot; Sue Gowen &middot; 07837 875955
          </p>
          <div class="flex justify-between items-baseline gap-4">
            <h3 class="text-xl font-bold text-slate-900 print:text-2xl">
              Weekly Exercise Log
            </h3>
            <div
              class="text-sm text-slate-500 whitespace-nowrap print:text-slate-900 print:font-medium"
            >
              Week of: _________________
            </div>
          </div>
        </div>

        <div class="overflow-x-auto print:overflow-visible">
          <table class="w-full text-left border-collapse">
            <thead>
              <tr class="bg-slate-50/50 print:bg-slate-100">
                <th
                  class="p-4 border-b border-r border-slate-200 font-semibold text-slate-700 w-32 print:p-3 print:border-slate-900 print:text-slate-900"
                >
                  Day
                </th>
                <th
                  class="p-4 border-b border-r border-slate-200 font-semibold text-slate-700 print:p-3 print:border-slate-900 print:text-slate-900 print:w-44"
                >
                  Focus
                </th>
                <th
                  class="p-4 border-b border-r border-slate-200 font-semibold text-slate-700 w-24 text-center print:p-3 print:border-slate-900 print:text-slate-900"
                >
                  Completed
                </th>
                <th
                  class="p-4 border-b border-slate-200 font-semibold text-slate-700 print:p-3 print:border-slate-900 print:text-slate-900"
                >
                  Notes / How did you feel?
                </th>
              </tr>
            </thead>
            <tbody>
              <tr
                v-for="row in weeklyRows"
                :key="row.day"
                class="border-b border-slate-100 last:border-0 print:border-slate-900"
              >
                <td
                  class="p-4 border-r border-slate-100 font-medium text-slate-900 print:p-3.5 print:border-slate-900"
                >
                  {{ row.day }}
                </td>
                <td
                  class="p-4 border-r border-slate-100 text-slate-600 print:p-3.5 print:border-slate-900 print:text-slate-900"
                >
                  {{ row.focus }}
                </td>
                <td
                  class="p-4 border-r border-slate-100 text-center print:p-3.5 print:border-slate-900"
                >
                  <div
                    class="w-6 h-6 border-2 border-slate-300 rounded mx-auto print:border-slate-900"
                  />
                </td>
                <td
                  class="p-4 text-slate-500 italic print:p-3.5 print:not-italic print:text-slate-900"
                >
                  <span class="print:hidden">
                    ____________________________________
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
              <h4 class="font-semibold text-slate-900 text-sm mb-1">
                Weekly Goal
              </h4>
              <p class="text-sm text-slate-600 print:text-slate-900">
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
