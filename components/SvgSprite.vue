<template>
  <div
    ref="root"
    class="fixed w-0 h-0"
    v-html="icons"
    :style="{
      top: '-9999px',
      left: '-9999px',
    }"
  ></div>
</template>

<script setup lang="ts">
import { watch, ref } from "vue";
import EventBus from "../utils/EventBus";
const props = defineProps({
  location: {
    type: String,
    default: "/icons.svg",
  },
});
const icons = ref("");
const load = () => {
  fetch(props.location)
    .then((response) => response.text())
    .then((svg) => {
      icons.value = svg;
      if (props.location !== "/icons.svg") {
        EventBus.emit("icons-loaded");
      }
    });
};

watch(
  () => props.location,
  () => {
    load();
  },
);
load();
</script>
