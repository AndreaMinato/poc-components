<template>
  <div :class="classes" :title="fullPath">{{ path }}</div>
</template>

<script lang="ts" setup>
import { isFunction, get } from "lodash";
import { computed, type PropType } from "vue";
import type { PathTableCell } from "./test";

const props = defineProps({
  row: {
    type: Object,
    default: () => ({}),
  },
  type: {
    type: Object as PropType<PathTableCell>,
    default: () => ({}),
  },
});

const path = computed(() => {
  return fullPath.value.slice(-3, -1).join(" / ");
});

const fullPath = computed(() => {
  return value.value.split("§");
});

const value = computed(() => {
  if (!props.type.field) return "";
  if (isFunction(props.type.field)) {
    return props.type.field(props.row);
  }
  return get(props.row, props.type.field) || "-";
});

const classes = computed(() => {
  if (!props.type.classes) return "";
  if (isFunction(props.type.classes)) {
    return props.type.classes(props.row);
  }
  return get(props.row, props.type.classes) || props.type.classes;
});
</script>

<style></style>
