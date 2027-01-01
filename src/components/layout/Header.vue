<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from "vue";
import { useRoute, useRouter } from "vue-router";
import { Menu, Phone, X } from "lucide-vue-next";
import { cn } from "@/lib/utils";

const suePhoto = "./images/sue-gowen.jpg";
const isScrolled = ref(false);
const mobileMenuOpen = ref(false);
const route = useRoute();
const router = useRouter();

const navItems = [
  { label: "Home", href: "#home" },
  { label: "Classes", href: "#classes" },
  { label: "Schedule", href: "#schedule" },
  { label: "Testimonials", href: "#testimonials" },
  { label: "Exercises", href: "#exercises" },
  { label: "TheraBand", href: "#theraband" },
  { label: "Contact", href: "#contact" },
];

const handleScroll = () => {
  isScrolled.value = window.scrollY > 10;
};

onMounted(() => {
  window.addEventListener("scroll", handleScroll, { passive: true });
});

onBeforeUnmount(() => {
  window.removeEventListener("scroll", handleScroll);
});

const navigateToSection = (href: string) => {
  mobileMenuOpen.value = false;
  const el = document.querySelector(href);
  if (el) {
    el.scrollIntoView({ behavior: "smooth" });
  } else if (route.path !== "/") {
    router.push("/" + href);
  }
};

const handleAvatarError = (event: Event) => {
  const img = event.target as HTMLImageElement;
  img.src = "https://placehold.co/100x120?text=Sue";
};
</script>

<template>
  <header
    :class="
      cn(
        'sticky top-0 z-50 w-full transition-all duration-300 border-b print:hidden',
        isScrolled
          ? 'bg-white/95 backdrop-blur-md border-border shadow-sm py-2'
          : 'bg-white border-transparent py-3.5'
      )
    "
  >
    <div class="container mx-auto px-4 flex items-center justify-between gap-4">
      <div class="flex items-center gap-4">
        <div class="relative group shrink-0">
          <div
            class="absolute -inset-0.5 bg-gradient-to-r from-primary to-secondary rounded-[50%] opacity-75 group-hover:opacity-100 transition duration-500 blur-[2px]"
          />
          <div
            class="relative w-16 h-20 rounded-[50%] overflow-hidden border-2 border-white shadow-md"
          >
            <img
              :src="suePhoto"
              alt="Sue Gowen"
              class="w-full h-full object-cover"
              @error="handleAvatarError"
            />
          </div>
        </div>
        <div>
          <h1
            class="text-xl md:text-2xl font-heading font-bold text-primary leading-tight"
          >
            Freedom Flow Fitness
          </h1>
          <p class="text-base text-slate-700 font-medium">
            Senior Fitness Specialist
          </p>
        </div>
      </div>

      <nav class="hidden xl:flex items-center gap-5" aria-label="Main navigation">
        <button
          v-for="item in navItems"
          :key="item.label"
          type="button"
          class="min-h-[44px] inline-flex items-center px-1.5 text-base font-medium text-slate-800 hover:text-primary transition-colors relative group"
          @click="navigateToSection(item.href)"
        >
          {{ item.label }}
          <span
            class="absolute bottom-1.5 left-1.5 w-0 h-0.5 bg-primary transition-all group-hover:w-[calc(100%-0.75rem)]"
          />
        </button>

        <a
          href="./latest-class-info.pdf"
          target="_blank"
          rel="noopener noreferrer"
          class="min-h-[44px] inline-flex items-center px-1.5 text-base font-bold text-primary hover:text-primary/80 transition-colors relative group whitespace-nowrap"
        >
          Class PDF
          <span
            class="absolute bottom-1.5 left-1.5 w-0 h-0.5 bg-primary transition-all group-hover:w-[calc(100%-0.75rem)]"
          />
        </a>

        <a
          href="tel:07837875955"
          class="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 rounded-full bg-primary text-primary-foreground hover:bg-primary/90 text-base font-semibold shadow-lg shadow-primary/20 hover:shadow-primary/30 transition-all whitespace-nowrap"
        >
          <Phone class="w-4 h-4 shrink-0" />
          <span>07837 875955</span>
        </a>
      </nav>

      <button
        type="button"
        class="xl:hidden min-w-[44px] min-h-[44px] inline-flex items-center justify-center rounded-lg text-slate-900 hover:bg-slate-100"
        aria-label="Toggle menu"
        :aria-expanded="mobileMenuOpen"
        @click="mobileMenuOpen = !mobileMenuOpen"
      >
        <X v-if="mobileMenuOpen" class="w-7 h-7" />
        <Menu v-else class="w-7 h-7" />
      </button>
    </div>

    <div
      v-if="mobileMenuOpen"
      class="xl:hidden absolute top-full left-0 w-full bg-white border-b border-border shadow-lg mobile-menu-enter"
    >
      <div class="container mx-auto px-4 py-4 flex flex-col gap-1">
        <button
          v-for="item in navItems"
          :key="item.label"
          type="button"
          class="text-left min-h-[48px] flex items-center text-lg font-medium text-slate-900 hover:text-primary border-b border-slate-200 last:border-0"
          @click="navigateToSection(item.href)"
        >
          {{ item.label }}
        </button>
        <a
          href="./latest-class-info.pdf"
          target="_blank"
          rel="noopener noreferrer"
          class="text-left min-h-[48px] flex items-center text-lg font-bold text-primary hover:text-primary/80 border-b border-slate-200"
          @click="mobileMenuOpen = false"
        >
          Latest Class Info (PDF)
        </a>
        <a
          href="tel:07837875955"
          class="w-full inline-flex items-center justify-center gap-2 mt-3 min-h-[48px] rounded-full bg-primary text-primary-foreground hover:bg-primary/90 text-lg font-semibold"
        >
          <Phone class="w-5 h-5" />
          <span>Call Sue: 07837 875955</span>
        </a>
      </div>
    </div>
  </header>
</template>
