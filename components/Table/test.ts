/* eslint-disable @typescript-eslint/no-explicit-any */

export type CellClick = `n_table:${string}`;
export type ButtonClick = `n_table_button:${string}`;
export type TableRow = Record<string, any>;

export interface DefaultTableCell {
  field: string | ((row: any) => string | number);
  feature?: string;
  show?: (row: any) => boolean;
  classes?: string | ((row: any) => string);
  styles?: string | ((row: any) => string);
  cellClickEvent?: CellClick;
}
export interface BaseTableCell extends DefaultTableCell {
  transform: "base";

  transformParams?: never;
  decimals?: never;
  symbol?: never;
  variant?: never;
  icon?: never;
  iconClasses?: never;
  buttonClickAction?: never;
}
export interface PathTableCell extends DefaultTableCell {
  transform: "path";

  transformParams?: never;
  decimals?: never;
  symbol?: never;
  variant?: never;
  icon?: never;
  iconClasses?: never;
  buttonClickAction?: never;
}
export interface BooleanTableCell extends DefaultTableCell {
  transform: "boolean";

  transformParams?: never;
  decimals?: never;
  symbol?: never;
  variant?: never;
  icon?: never;
  iconClasses?: never;
  buttonClickAction?: never;
}

export interface TimezoneTableCell extends DefaultTableCell {
  transform: "tz";
  transformParams?: { tz: string; format: Intl.DateTimeFormatOptions };

  decimals?: never;
  symbol?: never;
  variant?: never;
  icon?: never;
  iconClasses?: never;
  buttonClickAction?: never;
}

export interface ButtonTableCell extends DefaultTableCell {
  transform: "button";
  icon: string | ((row: any) => string);
  iconClasses: string | ((row: any) => string);
  buttonClickAction: ButtonClick;

  transformParams?: never;
  decimals?: never;
  symbol?: never;
  variant?: never;
}
export interface NumberTableCell extends DefaultTableCell {
  transform: "number";
  decimals?: number;

  icon?: never;
  iconClasses?: never;
  buttonClickAction?: never;
  transformParams?: never;
  symbol?: never;
  variant?: never;
}
export interface CurrencyTableCell extends DefaultTableCell {
  transform: "currency";
  decimals?: number;
  symbol?: string;

  icon?: never;
  iconClasses?: never;
  buttonClickAction?: never;
  transformParams?: never;
  variant?: never;
}

export type TableCell =
  | BaseTableCell
  | DefaultTableCell
  | PathTableCell
  | BooleanTableCell
  | TimezoneTableCell
  | ButtonTableCell
  | NumberTableCell
  | CurrencyTableCell;

export interface TableColumn {
  feature?: string;
  columnName: string;
  displays: Array<TableCell>;
  minWidth?: string;
  maxWidth?: string;
}
