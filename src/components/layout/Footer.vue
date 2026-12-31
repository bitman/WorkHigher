<script setup lang="ts">
import { Heart, Mail, Phone } from "lucide-vue-next";

const currentYear = new Date().getFullYear();
</script>

<template>
  <footer class="bg-slate-900 text-slate-200 py-12 mt-auto print:hidden">
    <div class="container mx-auto px-4">
      <div class="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
        <div>
          <h3
            class="text-xl font-heading font-bold text-white mb-4 flex items-center gap-2"
          >
            <span
              class="w-8 h-8 rounded-full bg-primary flex items-center justify-center text-white text-sm"
            >
              FF
            </span>
            Freedom Flow Fitness
          </h3>
          <p class="text-slate-400 mb-4 max-w-xs">
            Dedicated to helping seniors maintain independence, strength, and
            vitality through safe, effective exercise.
          </p>
        </div>

        <div>
          <h4 class="text-lg font-bold text-white mb-4">Contact</h4>
          <ul class="space-y-3">
            <li>
              <a
                href="tel:07837875955"
                class="flex items-center gap-2 hover:text-primary transition-colors"
              >
                <Phone class="w-4 h-4" />
                <span>07837 875955</span>
              </a>
            </li>
            <li>
              <span class="flex items-center gap-2 text-slate-400">
                <Mail class="w-4 h-4" />
                <span>Available for classes &amp; private sessions</span>
              </span>
            </li>
          </ul>
        </div>

        <div>
          <h4 class="text-lg font-bold text-white mb-4">Quick Links</h4>
          <ul class="space-y-2">
            <li>
              <a href="#home" class="hover:text-primary transition-colors">
                Home
              </a>
            </li>
            <li>
              <a href="#schedule" class="hover:text-primary transition-colors">
                Weekly Schedule
              </a>
            </li>
            <li>
              <a
                href="#testimonials"
                class="hover:text-primary transition-colors"
              >
                Testimonials
              </a>
            </li>
            <li>
              <a href="#exercises" class="hover:text-primary transition-colors">
                Exercise Library
              </a>
            </li>
            <li>
              <a href="#safety" class="hover:text-primary transition-colors">
                Safety Guidelines
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div
        class="border-t border-slate-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-slate-500"
      >
        <p>&copy; {{ currentYear }} Freedom Flow Fitness. All rights reserved.</p>
        <p class="flex items-center gap-1">
          Made with
          <Heart class="w-3 h-3 text-red-500 fill-red-500" />
          for seniors everywhere
        </p>
      </div>
    </div>
  </footer>
</template>
