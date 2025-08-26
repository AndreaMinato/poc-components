<template>
  <div class="whitespace-nowrap" :class="classes" :title="timezone">
    {{ zoned }}
  </div>
</template>

<script lang="ts" setup>
import { tz } from "@/filters/time";
import { isFunction, get } from "lodash";
import { computed, type PropType } from "vue";
import type { TimezoneTableCell } from "./test";

const props = defineProps({
  row: {
    type: Object,
    default: () => ({}),
  },
  type: {
    type: Object as PropType<TimezoneTableCell>,
    default: () => ({}),
  },
});

const value = computed(() => {
  if (!props.type.field) return 0;
  if (isFunction(props.type.field)) {
    return props.type.field(props.row) as number;
  }
  return (get(props.row, props.type.field) as Date | number) || 0;
});

const timezone = computed((): string => {
  if (!props.type.transformParams || !props.type.transformParams.tz)
    return Intl.DateTimeFormat().resolvedOptions().timeZone;

  return (
    get(props.row, props.type.transformParams.tz) ||
    props.type.transformParams.tz
  );
});

const zoned = computed(() => {
  return tz(value.value, timezone.value, props.type.transformParams?.format);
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
