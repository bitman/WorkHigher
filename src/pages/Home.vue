<script setup lang="ts">
import { ref, type Component } from "vue";
import {
  Activity,
  Coffee,
  Dumbbell,
  Footprints,
  Mail,
  Phone,
  ShieldCheck,
  Sparkles,
  StretchHorizontal,
  Wind,
} from "lucide-vue-next";
import MotionReveal from "@/components/MotionReveal.vue";
import Badge from "@/components/ui/Badge.vue";
import Button from "@/components/ui/Button.vue";
import Tabs from "@/components/ui/Tabs.vue";
import TabsList from "@/components/ui/TabsList.vue";
import TabsTrigger from "@/components/ui/TabsTrigger.vue";
import TabsContent from "@/components/ui/TabsContent.vue";
import ExerciseCard from "@/components/exercises/ExerciseCard.vue";
import Classes from "@/components/sections/Classes.vue";
import Testimonials from "@/components/sections/Testimonials.vue";
import ProgressTracking from "@/components/sections/ProgressTracking.vue";
import {
  exercisesData,
  type ExerciseCategoryKey,
} from "@/data/exercises";

const activeTab = ref<ExerciseCategoryKey>("sitting");

interface ScheduleItem {
  day: string;
  focus: string;
  icon: Component;
  color: string;
  category: ExerciseCategoryKey;
}

const scheduleItems: ScheduleItem[] = [
  {
    day: "Monday",
    focus: "Strength & Balance",
    icon: Dumbbell,
    color: "bg-blue-100 text-blue-800",
    category: "balance",
  },
  {
    day: "Tuesday",
    focus: "Flexibility & Sitting",
    icon: StretchHorizontal,
    color: "bg-green-100 text-green-800",
    category: "flexibility",
  },
  {
    day: "Wednesday",
    focus: "Core Strength",
    icon: Activity,
    color: "bg-purple-100 text-purple-800",
    category: "core",
  },
  {
    day: "Thursday",
    focus: "Legs & Balance",
    icon: Footprints,
    color: "bg-orange-100 text-orange-800",
    category: "legs",
  },
  {
    day: "Friday",
    focus: "Tai Chi & Balance",
    icon: Wind,
    color: "bg-teal-100 text-teal-800",
    category: "taichi",
  },
  {
    day: "Saturday",
    focus: "Mixed Exercises",
    icon: Sparkles,
    color: "bg-pink-100 text-pink-800",
    category: "sitting",
  },
  {
    day: "Sunday",
    focus: "Rest & Relax",
    icon: Coffee,
    color: "bg-slate-200 text-slate-800",
    category: "sitting",
  },
];

const exerciseTabs: { value: ExerciseCategoryKey; label: string }[] = [
  { value: "sitting", label: "Sitting" },
  { value: "flexibility", label: "Flexibility" },
  { value: "balance", label: "Balance" },
  { value: "core", label: "Core" },
  { value: "legs", label: "Legs" },
  { value: "taichi", label: "Tai Chi" },
  { value: "theraband", label: "TheraBand" },
];

const selectCategory = (category: ExerciseCategoryKey) => {
  activeTab.value = category;
  document.getElementById("exercises")?.scrollIntoView({ behavior: "smooth" });
};

const scrollToId = (id: string) => {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
};
</script>

<template>
  <div class="flex flex-col gap-10 pb-12 print:gap-0 print:pb-0">
    <section
      id="home"
      class="relative bg-gradient-to-b from-blue-50 to-white py-14 md:py-20 overflow-hidden print:hidden"
    >
      <div
        class="absolute top-0 right-0 w-1/3 h-full bg-blue-100/30 skew-x-12 translate-x-20 blur-3xl"
      />
      <div
        class="absolute bottom-0 left-0 w-1/3 h-full bg-green-100/30 -skew-x-12 -translate-x-20 blur-3xl"
      />
      <div class="container mx-auto px-4 relative z-10">
        <div class="max-w-3xl mx-auto text-center">
          <MotionReveal :y="20" :duration="0.6" :immediate="true">
            <Badge
              class="mb-4 bg-primary/10 text-primary hover:bg-primary/20 px-4 py-1.5 text-base font-semibold rounded-full border-none"
            >
              Weekly Exercise Plan
            </Badge>
            <h1
              class="text-4xl md:text-5xl lg:text-6xl font-heading font-bold text-slate-900 mb-6 leading-tight"
            >
              Stay Active, Strong, and
              <span class="text-primary">Independent</span>
            </h1>
            <p class="text-lg md:text-xl text-slate-700 mb-8 leading-relaxed">
              A safe, effective exercise programme designed specifically for
              older adults to improve balance, strength, and flexibility.
            </p>
            <div class="flex flex-wrap justify-center gap-4">
              <Button
                size="lg"
                class="rounded-full px-8 text-lg min-h-[52px] shadow-lg shadow-primary/20"
                @click="scrollToId('classes')"
              >
                View Local Classes
              </Button>
              <Button
                size="lg"
                variant="outline"
                class="rounded-full px-8 text-lg min-h-[52px] bg-white border-slate-300 text-slate-900 hover:bg-slate-50"
                @click="scrollToId('exercises')"
              >
                Browse Exercises
              </Button>
            </div>
          </MotionReveal>
        </div>
      </div>
    </section>

    <Classes />

    <section id="schedule" class="container mx-auto px-4 print:hidden">
      <div class="text-center mb-10">
        <h2 class="text-3xl md:text-4xl font-heading font-bold text-slate-900 mb-4">
          Weekly Home Schedule
        </h2>
        <p class="text-lg text-slate-700 max-w-2xl mx-auto leading-relaxed">
          A balanced routine designed to keep you active without overexertion.
          Listen to your body and rest when needed.
        </p>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <MotionReveal
          v-for="(item, idx) in scheduleItems"
          :key="item.day"
          :y="20"
          :duration="0.45"
          :delay="idx * 0.08"
        >
          <button
            type="button"
            class="w-full text-left bg-white rounded-2xl p-6 border border-slate-200 shadow-sm hover:shadow-md transition-all cursor-pointer hover:scale-[1.02] active:scale-[0.98] h-full flex flex-col"
            @click="selectCategory(item.category)"
          >
            <div
              :class="[
                'w-12 h-12 rounded-xl flex items-center justify-center mb-4',
                item.color,
              ]"
            >
              <component :is="item.icon" class="w-6 h-6" />
            </div>
            <h3 class="text-xl font-bold text-slate-900 mb-1.5">
              {{ item.day }}
            </h3>
            <p class="text-base text-slate-700 font-medium">{{ item.focus }}</p>
            <span
              class="text-base text-primary mt-auto pt-3 font-semibold flex items-center"
            >
              View Exercises <span class="ml-1">&rarr;</span>
            </span>
          </button>
        </MotionReveal>
      </div>
    </section>

    <Testimonials />

    <ProgressTracking />

    <section id="exercises" class="bg-slate-50 py-16 print:hidden">
      <div class="container mx-auto px-4">
        <div class="text-center mb-10">
          <h2 class="text-3xl md:text-4xl font-heading font-bold text-slate-900 mb-4">
            Exercise Library
          </h2>
          <p class="text-lg text-slate-700 max-w-2xl mx-auto leading-relaxed">
            Explore our collection of safe, effective exercises. Select any card
            to view detailed instructions.
          </p>
        </div>

        <Tabs
          :model-value="activeTab"
          class="w-full"
          @update:model-value="(v) => (activeTab = v as ExerciseCategoryKey)"
        >
          <div class="flex justify-center mb-10 overflow-x-auto pb-2">
            <TabsList
              class="h-auto p-1.5 bg-white border border-slate-200 rounded-full shadow-sm inline-flex gap-1"
            >
              <TabsTrigger
                v-for="tab in exerciseTabs"
                :key="tab.value"
                :value="tab.value"
                class="rounded-full px-6 py-2.5 min-h-[44px] text-base font-semibold text-slate-800 data-[state=active]:bg-primary data-[state=active]:text-white"
              >
                {{ tab.label }}
              </TabsTrigger>
            </TabsList>
          </div>

          <TabsContent
            v-for="tab in exerciseTabs"
            :key="tab.value"
            :value="tab.value"
            class="mt-0"
          >
            <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              <ExerciseCard
                v-for="(exercise, idx) in exercisesData[tab.value]"
                :key="idx"
                v-bind="exercise"
              />
            </div>
          </TabsContent>
        </Tabs>

        <div
          v-if="activeTab === 'theraband'"
          class="mt-8 bg-blue-50 rounded-2xl border border-blue-200/80 p-6 flex flex-col sm:flex-row gap-4 items-start"
        >
          <ShieldCheck class="w-8 h-8 text-primary shrink-0" />
          <p class="text-lg text-slate-800 leading-relaxed">
            <strong class="font-semibold text-slate-900">Staying safe with your band:</strong>
            check your band for nicks or tears before each use, keep movements
            slow and breathe normally, and stop if you feel pain. If you are
            unsure, check with your GP or physiotherapist first.
          </p>
        </div>
      </div>
    </section>

    <section id="safety" class="container mx-auto px-4 print:hidden">
      <div class="bg-blue-50 rounded-3xl p-8 md:p-12 border border-blue-200/80">
        <div class="flex flex-col md:flex-row gap-8 items-start">
          <div class="bg-white p-4 rounded-2xl shadow-sm shrink-0">
            <ShieldCheck class="w-12 h-12 text-primary" />
          </div>
          <div>
            <h2 class="text-2xl md:text-3xl font-heading font-bold text-slate-900 mb-5">
              Safety First
            </h2>
            <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
              <ul class="space-y-3.5 text-lg">
                <li class="flex items-start gap-3">
                  <div
                    class="w-2 h-2 rounded-full bg-primary mt-3 shrink-0"
                  />
                  <p class="text-slate-800 leading-relaxed">
                    Always wear comfortable clothing and supportive shoes.
                  </p>
                </li>
                <li class="flex items-start gap-3">
                  <div
                    class="w-2 h-2 rounded-full bg-primary mt-3 shrink-0"
                  />
                  <p class="text-slate-800 leading-relaxed">
                    Keep a sturdy chair or wall nearby for support.
                  </p>
                </li>
                <li class="flex items-start gap-3">
                  <div
                    class="w-2 h-2 rounded-full bg-primary mt-3 shrink-0"
                  />
                  <p class="text-slate-800 leading-relaxed">
                    Stop immediately if you feel pain, dizziness, or shortness
                    of breath.
                  </p>
                </li>
              </ul>
              <ul class="space-y-3.5 text-lg">
                <li class="flex items-start gap-3">
                  <div
                    class="w-2 h-2 rounded-full bg-primary mt-3 shrink-0"
                  />
                  <p class="text-slate-800 leading-relaxed">
                    Stay hydrated by drinking water before, during, and after
                    exercise.
                  </p>
                </li>
                <li class="flex items-start gap-3">
                  <div
                    class="w-2 h-2 rounded-full bg-primary mt-3 shrink-0"
                  />
                  <p class="text-slate-800 leading-relaxed">
                    Start slowly and gradually increase intensity over time.
                  </p>
                </li>
                <li class="flex items-start gap-3">
                  <div
                    class="w-2 h-2 rounded-full bg-primary mt-3 shrink-0"
                  />
                  <p class="text-slate-800 leading-relaxed">
                    Consult your doctor before starting any new exercise
                    programme.
                  </p>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section id="contact" class="container mx-auto px-4 print:hidden">
      <div
        class="bg-slate-900 rounded-3xl p-8 md:p-14 text-center text-white relative overflow-hidden"
      >
        <div
          class="absolute top-0 left-0 w-full h-full bg-[url('https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?q=80&w=2070&auto=format&fit=crop')] opacity-10 bg-cover bg-center"
        />
        <div class="relative z-10 max-w-2xl mx-auto">
          <h2 class="text-3xl md:text-4xl font-heading font-bold mb-5">
            Ready to Get Started?
          </h2>
          <p class="text-slate-200 text-lg mb-8 leading-relaxed">
            If you have any questions about the classes, exercises, or a
            personalised plan, please don't hesitate to get in touch.
          </p>
          <div class="flex flex-wrap justify-center gap-4">
            <a
              href="tel:07837875955"
              class="inline-flex items-center justify-center gap-3 rounded-full px-8 min-h-[56px] text-lg font-semibold bg-primary text-primary-foreground hover:bg-primary/90 shadow-lg shadow-primary/25 transition-colors"
            >
              <Phone class="w-5 h-5 shrink-0" />
              <span>Call Sue: 07837 875955</span>
            </a>
            <a
              href="mailto:sue@freedomflow.uk"
              class="inline-flex items-center justify-center gap-3 rounded-full px-8 min-h-[56px] text-lg font-semibold bg-white text-slate-900 hover:bg-slate-100 shadow-lg transition-colors"
            >
              <Mail class="w-5 h-5 text-primary shrink-0" />
              <span>Email: sue@freedomflow.uk</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>
