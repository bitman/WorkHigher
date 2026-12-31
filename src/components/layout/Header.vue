<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from "vue";
import { useRoute, useRouter } from "vue-router";
import { Menu, Phone, X } from "lucide-vue-next";
import Button from "@/components/ui/Button.vue";
import { cn } from "@/lib/utils";

const suePhoto = "./images/sue-gowen.jpg";
const isScrolled = ref(false);
const mobileMenuOpen = ref(false);
const route = useRoute();
const router = useRouter();

const navItems = [
  { label: "Home", href: "#home" },
  { label: "Weekly Schedule", href: "#schedule" },
  { label: "Testimonials", href: "#testimonials" },
  { label: "Exercises", href: "#exercises" },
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

const openClassInfo = () => {
  window.open("./latest-class-info.pdf", "_blank");
};

const navigateToSection = (href: string) => {
  mobileMenuOpen.value = false;
  const el = document.querySelector(href);
  if (el) {
    el.scrollIntoView({ behavior: "smooth" });
  } else if (route.path !== "/") {
    router.push("/" + href);
  }
};

const callSue = () => {
  window.location.href = "tel:07837875955";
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
          : 'bg-white border-transparent py-4'
      )
    "
  >
    <div class="container mx-auto px-4 flex items-center justify-between">
      <div class="flex items-center gap-4">
        <div class="relative group">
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
          <p class="text-sm text-muted-foreground font-medium">
            Senior Fitness Specialist
          </p>
        </div>
      </div>

      <nav class="hidden md:flex items-center gap-8">
        <button
          v-for="item in navItems"
          :key="item.label"
          type="button"
          class="text-sm font-medium text-foreground/80 hover:text-primary transition-colors relative group"
          @click="navigateToSection(item.href)"
        >
          {{ item.label }}
          <span
            class="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary transition-all group-hover:w-full"
          />
        </button>

        <button
          type="button"
          class="text-sm font-bold text-primary hover:text-primary/80 transition-colors relative group flex items-center gap-1"
          @click="openClassInfo"
        >
          Class Info
          <span
            class="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary transition-all group-hover:w-full"
          />
        </button>

        <Button
          variant="default"
          size="sm"
          class="gap-2 rounded-full shadow-lg shadow-primary/20 hover:shadow-primary/30 transition-all"
          @click="callSue"
        >
          <Phone class="w-4 h-4" />
          <span>07837 875955</span>
        </Button>
      </nav>

      <button
        type="button"
        class="md:hidden p-2 text-foreground"
        aria-label="Toggle menu"
        @click="mobileMenuOpen = !mobileMenuOpen"
      >
        <X v-if="mobileMenuOpen" class="w-6 h-6" />
        <Menu v-else class="w-6 h-6" />
      </button>
    </div>

    <div
      v-if="mobileMenuOpen"
      class="md:hidden absolute top-full left-0 w-full bg-white border-b border-border shadow-lg mobile-menu-enter"
    >
      <div class="container mx-auto px-4 py-4 flex flex-col gap-4">
        <button
          v-for="item in navItems"
          :key="item.label"
          type="button"
          class="text-left py-2 text-base font-medium text-foreground hover:text-primary border-b border-border/50 last:border-0"
          @click="navigateToSection(item.href)"
        >
          {{ item.label }}
        </button>
        <button
          type="button"
          class="text-left py-2 text-base font-bold text-primary hover:text-primary/80 border-b border-border/50"
          @click="openClassInfo"
        >
          Latest Class Info (PDF)
        </button>
        <Button class="w-full gap-2 mt-2" @click="callSue">
          <Phone class="w-4 h-4" />
          <span>Call Sue</span>
        </Button>
      </div>
    </div>
  </header>
</template>
