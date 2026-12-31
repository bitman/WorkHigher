<script setup lang="ts">
import { ref, type Component } from "vue";
import { Activity, Calendar, Clock, Phone, ShieldCheck } from "lucide-vue-next";
import MotionReveal from "@/components/MotionReveal.vue";
import Badge from "@/components/ui/Badge.vue";
import Button from "@/components/ui/Button.vue";
import Tabs from "@/components/ui/Tabs.vue";
import TabsList from "@/components/ui/TabsList.vue";
import TabsTrigger from "@/components/ui/TabsTrigger.vue";
import TabsContent from "@/components/ui/TabsContent.vue";
import ExerciseCard from "@/components/exercises/ExerciseCard.vue";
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
    icon: Activity,
    color: "bg-blue-100 text-blue-700",
    category: "balance",
  },
  {
    day: "Tuesday",
    focus: "Flexibility & Sitting",
    icon: Activity,
    color: "bg-green-100 text-green-700",
    category: "flexibility",
  },
  {
    day: "Wednesday",
    focus: "Core Strength",
    icon: Activity,
    color: "bg-purple-100 text-purple-700",
    category: "core",
  },
  {
    day: "Thursday",
    focus: "Legs & Balance",
    icon: Activity,
    color: "bg-orange-100 text-orange-700",
    category: "legs",
  },
  {
    day: "Friday",
    focus: "Tai Chi & Balance",
    icon: Activity,
    color: "bg-teal-100 text-teal-700",
    category: "taichi",
  },
  {
    day: "Saturday",
    focus: "Mixed Exercises",
    icon: Calendar,
    color: "bg-pink-100 text-pink-700",
    category: "sitting",
  },
  {
    day: "Sunday",
    focus: "Rest & Relax",
    icon: Clock,
    color: "bg-slate-100 text-slate-700",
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
];

const selectCategory = (category: ExerciseCategoryKey) => {
  activeTab.value = category;
  document.getElementById("exercises")?.scrollIntoView({ behavior: "smooth" });
};

const scrollToId = (id: string) => {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
};

const callSue = () => {
  window.location.href = "tel:07837875955";
};
</script>

<template>
  <div class="flex flex-col gap-12 pb-20 print:gap-0 print:pb-0">
    <section
      id="home"
      class="relative bg-gradient-to-b from-blue-50 to-white py-16 md:py-24 overflow-hidden print:hidden"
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
              class="mb-4 bg-primary/10 text-primary hover:bg-primary/20 px-4 py-1.5 text-sm font-medium rounded-full border-none"
            >
              Weekly Exercise Plan
            </Badge>
            <h1
              class="text-4xl md:text-5xl lg:text-6xl font-heading font-bold text-slate-900 mb-6 leading-tight"
            >
              Stay Active, Strong, and
              <span class="text-primary">Independent</span>
            </h1>
            <p class="text-lg md:text-xl text-slate-600 mb-8 leading-relaxed">
              A safe, effective exercise program designed specifically for
              seniors to improve balance, strength, and flexibility.
            </p>
            <div class="flex flex-wrap justify-center gap-4">
              <Button
                size="lg"
                class="rounded-full px-8 text-base h-12 shadow-lg shadow-primary/20"
                @click="scrollToId('schedule')"
              >
                View Schedule
              </Button>
              <Button
                size="lg"
                variant="outline"
                class="rounded-full px-8 text-base h-12 bg-white"
                @click="scrollToId('exercises')"
              >
                Browse Exercises
              </Button>
            </div>
          </MotionReveal>
        </div>
      </div>
    </section>

    <section id="schedule" class="container mx-auto px-4 print:hidden">
      <div class="text-center mb-12">
        <h2 class="text-3xl font-heading font-bold text-slate-900 mb-4">
          Weekly Schedule
        </h2>
        <p class="text-slate-600 max-w-2xl mx-auto">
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
          :delay="idx * 0.1"
        >
          <div
            class="bg-white rounded-2xl p-6 border border-border/50 shadow-sm hover:shadow-md transition-all cursor-pointer hover:scale-[1.02] active:scale-[0.98] h-full"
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
            <h3 class="text-xl font-bold text-slate-900 mb-2">
              {{ item.day }}
            </h3>
            <p class="text-slate-600 font-medium">{{ item.focus }}</p>
            <p
              class="text-sm text-primary mt-3 font-medium flex items-center"
            >
              View Exercises <span class="ml-1">&rarr;</span>
            </p>
          </div>
        </MotionReveal>
      </div>
    </section>

    <Testimonials />

    <ProgressTracking />

    <section id="exercises" class="bg-slate-50 py-20 print:hidden">
      <div class="container mx-auto px-4">
        <div class="text-center mb-12">
          <h2 class="text-3xl font-heading font-bold text-slate-900 mb-4">
            Exercise Library
          </h2>
          <p class="text-slate-600 max-w-2xl mx-auto">
            Explore our collection of safe, effective exercises. Click on any
            card to view detailed instructions.
          </p>
        </div>

        <Tabs
          :model-value="activeTab"
          class="w-full"
          @update:model-value="(v) => (activeTab = v as ExerciseCategoryKey)"
        >
          <div class="flex justify-center mb-10 overflow-x-auto pb-4">
            <TabsList
              class="h-auto p-1 bg-white border border-border/50 rounded-full shadow-sm inline-flex"
            >
              <TabsTrigger
                v-for="tab in exerciseTabs"
                :key="tab.value"
                :value="tab.value"
                class="rounded-full px-6 py-2.5 data-[state=active]:bg-primary data-[state=active]:text-white"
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
      </div>
    </section>

    <section id="safety" class="container mx-auto px-4 print:hidden">
      <div class="bg-blue-50 rounded-3xl p-8 md:p-12 border border-blue-100">
        <div class="flex flex-col md:flex-row gap-8 items-start">
          <div class="bg-white p-4 rounded-2xl shadow-sm shrink-0">
            <ShieldCheck class="w-12 h-12 text-primary" />
          </div>
          <div>
            <h2 class="text-2xl font-heading font-bold text-slate-900 mb-4">
              Safety First
            </h2>
            <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
              <ul class="space-y-3">
                <li class="flex items-start gap-3">
                  <div
                    class="w-1.5 h-1.5 rounded-full bg-primary mt-2 shrink-0"
                  />
                  <p class="text-slate-700">
                    Always wear comfortable clothing and supportive shoes.
                  </p>
                </li>
                <li class="flex items-start gap-3">
                  <div
                    class="w-1.5 h-1.5 rounded-full bg-primary mt-2 shrink-0"
                  />
                  <p class="text-slate-700">
                    Keep a sturdy chair or wall nearby for support.
                  </p>
                </li>
                <li class="flex items-start gap-3">
                  <div
                    class="w-1.5 h-1.5 rounded-full bg-primary mt-2 shrink-0"
                  />
                  <p class="text-slate-700">
                    Stop immediately if you feel pain, dizziness, or shortness
                    of breath.
                  </p>
                </li>
              </ul>
              <ul class="space-y-3">
                <li class="flex items-start gap-3">
                  <div
                    class="w-1.5 h-1.5 rounded-full bg-primary mt-2 shrink-0"
                  />
                  <p class="text-slate-700">
                    Stay hydrated by drinking water before, during, and after
                    exercise.
                  </p>
                </li>
                <li class="flex items-start gap-3">
                  <div
                    class="w-1.5 h-1.5 rounded-full bg-primary mt-2 shrink-0"
                  />
                  <p class="text-slate-700">
                    Start slowly and gradually increase intensity over time.
                  </p>
                </li>
                <li class="flex items-start gap-3">
                  <div
                    class="w-1.5 h-1.5 rounded-full bg-primary mt-2 shrink-0"
                  />
                  <p class="text-slate-700">
                    Consult your doctor before starting any new exercise
                    program.
                  </p>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section id="contact" class="container mx-auto px-4 mb-12 print:hidden">
      <div
        class="bg-slate-900 rounded-3xl p-8 md:p-16 text-center text-white relative overflow-hidden"
      >
        <div
          class="absolute top-0 left-0 w-full h-full bg-[url('https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?q=80&w=2070&auto=format&fit=crop')] opacity-10 bg-cover bg-center"
        />
        <div class="relative z-10 max-w-2xl mx-auto">
          <h2 class="text-3xl font-heading font-bold mb-6">
            Ready to Get Started?
          </h2>
          <p class="text-slate-300 text-lg mb-8">
            If you have any questions about the exercises or need a personalized
            plan, please don't hesitate to reach out.
          </p>
          <Button
            size="lg"
            class="rounded-full px-8 h-14 text-lg gap-3 bg-primary hover:bg-primary/90 shadow-lg shadow-primary/25"
            @click="callSue"
          >
            <Phone class="w-5 h-5" />
            Call Sue: 07837 875955
          </Button>
        </div>
      </div>
    </section>
  </div>
</template>
