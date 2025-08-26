<template>
  <div :class="classes">{{ tranformed }}</div>
</template>

<script lang="ts" setup>
import { toCurrency } from "@/filters/numbers";
import { isFunction, get } from "lodash";
import { computed, type PropType } from "vue";
import type { CurrencyTableCell } from "./test";

const props = defineProps({
  row: {
    type: Object,
    default: () => ({}),
  },
  type: {
    type: Object as PropType<CurrencyTableCell>,
    default: () => ({}),
  },
});

const tranformed = computed(() => {
  return toCurrency(value.value, symbol.value, props.type.decimals);
});

const value = computed(() => {
  if (!props.type.field) return "";
  if (isFunction(props.type.field)) {
    return props.type.field(props.row);
  }
  return get(props.row, props.type.field) || "-";
});

const symbol = computed((): string => {
  if (!props.type.symbol) return "";

  return get(props.row, props.type.symbol) || props.type.symbol;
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
