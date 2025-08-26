<template>
  <div :title="value" :class="classes" :style="styles">{{ value }}</div>
</template>

<script lang="ts" setup>
import { isFunction, get } from "lodash";
import { computed, type PropType } from "vue";
import type { TableCell } from "./test";

const props = defineProps({
  row: {
    type: Object,
    default: () => ({}),
  },
  type: {
    type: Object as PropType<TableCell>,
    default: () => ({}),
  },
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
const styles = computed(() => {
  if (!props.type.styles) return "";
  if (isFunction(props.type.styles)) {
    return props.type.styles(props.row);
  }
  return get(props.row, props.type.styles) || props.type.styles;
});
</script>

<style></style>
