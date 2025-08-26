<template>
  <NCheckbox :class="classes" v-model="value" :disabled="true" :style="style" />
</template>

<script lang="ts" setup>
import NCheckbox from "../Base/NCheckbox.vue";
import { isFunction, get } from "lodash";
import { computed, type PropType } from "vue";
import type { BooleanTableCell } from "./test";

const props = defineProps({
  row: {
    type: Object,
    default: () => ({}),
  },
  type: {
    type: Object as PropType<BooleanTableCell>,
    default: () => ({}),
  },
});

const value = computed(() => {
  if (!props.type.field) return false;
  if (isFunction(props.type.field)) {
    return Boolean(props.type.field(props.row));
  }
  return Boolean(get(props.row, props.type.field));
});

const classes = computed(() => {
  if (!props.type.classes) return "block h-6 w-6";
  if (isFunction(props.type.classes)) {
    return props.type.classes(props.row);
  }
  return get(props.row, props.type.classes) || props.type.classes;
});

const style = () => {
  if (props.type.cellClickEvent) {
    return "cursor:pointer;";
  } else {
    return "";
  }
};
</script>

<style></style>
