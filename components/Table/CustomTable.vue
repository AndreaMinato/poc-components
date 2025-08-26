<template>
  <div
    :style="cssVars"
    style="grid-template-columns: var(--columns-template)"
    class="grid row-gap-1 relative"
  >
    <div
      v-show="selectable"
      class="th__tempestive px-3 py-2 text-left text-xs font-medium text-nuboj-500 uppercase tracking-wider sticky top-0 bg-gray-50 border-b border-gray-200"
      style="background-color: inherit"
    >
      <NCheckbox v-model="selectAll" />
    </div>
    <div
      class="th__tempestive px-3 py-2 text-left text-xs font-medium text-nuboj-500 uppercase tracking-wider sticky top-0 bg-gray-50 border-b border-gray-200"
      style="background-color: inherit"
      v-for="(column, idx) in grantedColumns"
      :key="`${idx}_${column.columnName}`"
    >
      {{ column.columnName }}
    </div>
    <template v-for="(row, i) in rows" :key="`row_${i}`">
      <div class="border-b py-2 ps-3 pe-1" v-show="selectable">
        <NCheckbox
          :value="(row as any)[selectable]"
          :model-value="modelValue"
          @update:model-value="$emit('update:modelValue', $event)"
        />
      </div>

      <div
        v-for="(column, idx) in grantedColumns"
        :key="`${i}_${idx}`"
        class="border-b py-2 px-1"
      >
        <NCan
          v-for="(cell, index) in column.displays"
          :key="`${i}_${idx}_${index}`"
          :feature="cell.feature || ''"
          :operations="operations"
        >
          <component
            v-show="cell.show ? cell.show(row as never) : true"
            :is="cellComponentOf(cell, row)"
            :row="row"
            :type="cell"
            @click="dispatchClick(cell, row)"
            @[action(cell)]="
              $emit(
                (cell as ButtonTableCell).buttonClickAction ||
                  'n_table_button:click',
                $event,
              )
            "
          />
        </NCan>
      </div>
    </template>
  </div>
</template>

<script lang="ts" setup>
import { useTenant } from "@/stores";
import { computed, type PropType } from "vue";
import { can } from "../../security/can";
import type {
  TableColumn,
  TableCell,
  CellClick,
  ButtonClick,
  ButtonTableCell,
} from "./test";

import NBaseCell from "./BaseCell.vue";
import NBooleanCell from "./BooleanCell.vue";
import NButtonCell from "./ButtonCell.vue";
import NCurrencyCell from "./CurrencyCell.vue";
import NNumberCell from "./NumberCell.vue";
import NPathCell from "./PathCell.vue";
import NTimeZoneCell from "./TimeZoneCell.vue";
import NCan from "../NCan.vue";
import NCheckbox from "../Base/NCheckbox.vue";

const props = defineProps({
  selectable: {
    type: String,
    default: "",
  },
  modelValue: {
    type: Array,
    default: () => [],
  },
  rows: {
    type: Array,
    default: () => [],
  },
  typings: {
    type: Array as PropType<Array<TableColumn>>,
    default: () => [],
  },
  operations: {
    type: String,
    default: "",
  },
});

const emit = defineEmits<{
  (e: "update:modelValue", value: Array<string>): void;
  (e: "n_table:row-click", row: any): void;
  (e: CellClick, row: any): void;
  (e: ButtonClick, row: any): void;
}>();

const selectAll = computed({
  get() {
    return props.rows.length === props.modelValue.length;
  },
  set(value: boolean) {
    if (value) {
      emit(
        "update:modelValue",
        props.rows.map((row: any) => row[props.selectable]),
      );
    } else {
      emit("update:modelValue", []);
    }
  },
});

function dispatchClick(cell: TableCell, row: unknown) {
  if (cell.cellClickEvent) {
    emit(cell.cellClickEvent, row);
  } else {
    emit("n_table:row-click", row);
  }
}

const action = computed(() => {
  return (cell: TableCell) => {
    return (cell as ButtonTableCell).buttonClickAction || "button-cell-click";
  };
});

const cellComponentOf = computed(() => {
  return (cell: TableCell, row: unknown) => {
    let transform = "";
    if (typeof cell.transform === "function") {
      transform = cell.transform(row);
    } else {
      transform = cell.transform || "base";
    }
    switch (transform) {
      case "tz":
        return NTimeZoneCell;
      case "path":
        return NPathCell;
      case "number":
        return NNumberCell;
      case "boolean":
        return NBooleanCell;
      case "currency":
        return NCurrencyCell;
      case "button":
        return NButtonCell;
      default:
        return NBaseCell;
    }
  };
});

const tenant = useTenant();

const grantedColumns = computed(() => {
  return props.typings.filter((column) =>
    can(column.feature || "", props.operations.split("§"), tenant.name),
  );
});
const columnNumber = computed(() => {
  const total = grantedColumns.value.length;

  if (props.selectable) {
    return total + 1;
  }

  return total;
});
const gridColumnsWidth = computed(() => {
  const template = grantedColumns.value.map((column) => {
    return `minmax(${column.minWidth || "auto"}, ${column.maxWidth || "auto"})`;
  });

  if (props.selectable) {
    template.unshift("80px ");
  }
  return template;
});
const gridTemplateColumns = computed(() => {
  return gridColumnsWidth.value.join(" ");
});
const cssVars = computed(() => {
  return {
    "--columns-number": columnNumber.value,
    "--columns-template": gridTemplateColumns.value,
  };
});
</script>

<style></style>
