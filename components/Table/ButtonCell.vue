<template>
  <button
    :class="classes"
    @click.stop="$emit(type.buttonClickAction || 'n_table_button:click', row)"
  >
    <div class="flex flex-row">
      <SvgIcon v-show="icon" :icon="icon" :class="iconClasses" />
      <p class="ms-2" v-if="value">{{ value }}</p>
    </div>
  </button>
</template>

<script lang="ts" setup>
import { isFunction, get } from "lodash";
import { computed, type PropType } from "vue";
import type { ButtonTableCell } from "./test";
import SvgIcon from "../Base/SvgIcon.vue";

const props = defineProps({
  row: {
    type: Object,
    default: () => ({}),
  },
  type: {
    type: Object as PropType<ButtonTableCell>,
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

const icon = computed((): string => {
  if (!props.type.icon) return "";
  if (isFunction(props.type.icon)) {
    return props.type.icon(props.row);
  }
  return get(props.row, props.type.icon) || props.type.icon || "-";
});

const iconClasses = computed(() => {
  if (!props.type.iconClasses) return "";
  if (isFunction(props.type.iconClasses)) {
    return props.type.iconClasses(props.row);
  }
  return get(props.row, props.type.iconClasses) || props.type.iconClasses;
});
</script>

<style></style>
