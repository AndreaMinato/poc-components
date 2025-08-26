<template>
  <div :class="classes">{{ tranformed }}</div>
</template>

<script lang="ts" setup>
import { toNumber } from "@/filters/numbers";
import { isFunction, get } from "lodash";
import { computed, type PropType } from "vue";
import type { NumberTableCell } from "./test";

const props = defineProps({
  row: {
    type: Object,
    default: () => ({}),
  },
  type: {
    type: Object as PropType<NumberTableCell>,
    default: () => ({}),
  },
});

const tranformed = computed(() => {
  return toNumber(value.value, props.type.decimals);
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
