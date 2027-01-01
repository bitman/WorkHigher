<script setup lang="ts">
import { Heart, Mail, Phone } from "lucide-vue-next";

const logoSrc = "./images/freedom-flow-logo.png";
const currentYear = new Date().getFullYear();
</script>

<template>
  <footer class="bg-slate-900 text-slate-200 py-12 mt-auto print:hidden">
    <div class="container mx-auto px-4">
      <div class="grid grid-cols-1 md:grid-cols-3 gap-10 mb-8">
        <div>
          <div class="flex items-center gap-4 mb-4">
            <div
              class="bg-[#FAF9F5] rounded-xl px-3 py-2 shadow-sm shrink-0"
            >
              <img
                :src="logoSrc"
                alt="Freedom Flow Fitness logo"
                class="h-14 w-auto object-contain"
              />
            </div>
            <h3 class="text-xl font-heading font-bold text-white leading-snug">
              Freedom Flow Fitness
            </h3>
          </div>
          <p class="text-base text-slate-300 leading-relaxed max-w-sm">
            Dedicated to helping older adults maintain independence, strength,
            and vitality through safe, effective exercise.
          </p>
        </div>

        <div>
          <h4 class="text-lg font-bold text-white mb-4">Contact</h4>
          <ul class="space-y-1">
            <li>
              <a
                href="tel:07837875955"
                class="min-h-[44px] inline-flex items-center gap-2.5 text-base text-slate-200 hover:text-white underline-offset-4 hover:underline transition-colors"
              >
                <Phone class="w-5 h-5 text-blue-300 shrink-0" />
                <span>07837 875955</span>
              </a>
            </li>
            <li>
              <a
                href="mailto:sue@freedomflow.uk"
                class="min-h-[44px] inline-flex items-center gap-2.5 text-base text-slate-200 hover:text-white underline-offset-4 hover:underline transition-colors"
              >
                <Mail class="w-5 h-5 text-blue-300 shrink-0" />
                <span>sue@freedomflow.uk</span>
              </a>
            </li>
            <li class="pt-1 text-base text-slate-300">
              Available for classes &amp; private sessions
            </li>
          </ul>
        </div>

        <div>
          <h4 class="text-lg font-bold text-white mb-4">Quick Links</h4>
          <ul class="space-y-0.5">
            <li>
              <a
                href="#home"
                class="min-h-[44px] inline-flex items-center text-base text-slate-200 hover:text-white underline-offset-4 hover:underline transition-colors"
              >
                Home
              </a>
            </li>
            <li>
              <a
                href="#classes"
                class="min-h-[44px] inline-flex items-center text-base text-slate-200 hover:text-white underline-offset-4 hover:underline transition-colors"
              >
                Classes
              </a>
            </li>
            <li>
              <a
                href="#schedule"
                class="min-h-[44px] inline-flex items-center text-base text-slate-200 hover:text-white underline-offset-4 hover:underline transition-colors"
              >
                Weekly Schedule
              </a>
            </li>
            <li>
              <a
                href="#testimonials"
                class="min-h-[44px] inline-flex items-center text-base text-slate-200 hover:text-white underline-offset-4 hover:underline transition-colors"
              >
                Testimonials
              </a>
            </li>
            <li>
              <a
                href="#exercises"
                class="min-h-[44px] inline-flex items-center text-base text-slate-200 hover:text-white underline-offset-4 hover:underline transition-colors"
              >
                Exercise Library
              </a>
            </li>
            <li>
              <a
                href="#theraband"
                class="min-h-[44px] inline-flex items-center text-base text-slate-200 hover:text-white underline-offset-4 hover:underline transition-colors"
              >
                TheraBand Exercises
              </a>
            </li>
            <li>
              <a
                href="#safety"
                class="min-h-[44px] inline-flex items-center text-base text-slate-200 hover:text-white underline-offset-4 hover:underline transition-colors"
              >
                Safety Guidelines
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div
        class="border-t border-slate-700 pt-6 flex flex-col md:flex-row justify-between items-center gap-4 text-base text-slate-300"
      >
        <p>&copy; {{ currentYear }} Freedom Flow Fitness. All rights reserved.</p>
        <p class="flex items-center gap-1.5">
          Made with
          <Heart class="w-4 h-4 text-red-400 fill-red-400" />
          for older adults everywhere
        </p>
      </div>
    </div>
  </footer>
</template>
