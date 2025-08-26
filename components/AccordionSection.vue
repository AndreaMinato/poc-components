<template>
  <section class="relative">
    <div class="sticky z-10" style="top: var(--accordion-top, 0)">
      <slot name="accordion-header" :open="isOpen" :toggleOpen="toggleOpen">
        <div
          @click.stop="toggleOpen"
          class="flex items-center px-3 pe-6 bg-gray-100/10 backdrop-blur-xl py-4 cursor-pointer"
        >
          <NTitle class="flex-1 font-semibold truncate">
            {{ titleString }} {{ countString }}
          </NTitle>
          <SvgIcon
            icon="chevron_right"
            :class="{ 'rotate-180': isOpen }"
            class="accordion-icon w-4 h-4 transform"
          />
        </div>
      </slot>
    </div>
    <div v-show="isOpen">
      <slot />
    </div>
  </section>
</template>

<script lang="ts" setup>
import { computed, ref } from "vue";
import NTitle from "./Base/NTitle.vue";
import SvgIcon from "./Base/SvgIcon.vue";

const props = defineProps({
  name: {
    required: true,
    type: String,
  },
  title: {
    default: "",
    type: String,
  },
  count: {
    type: Number,
  },
  startOpen: {
    type: Boolean,
    default: true,
  },
});

const isOpen = ref(false);

function toggleOpen() {
  isOpen.value = !isOpen.value;
}

const titleString = computed(() => {
  return props.title || props.name;
});
const countString = computed(() => {
  return props.count ? "(" + props.count + ")" : "";
});
</script>
