export function toCurrency(
  _value: number,
  currency = "",
  decimal = 2,
  locale = "it-it",
) {
  const numberFormat = new Intl.NumberFormat(locale, {
    maximumFractionDigits: decimal,
  });
  return `${numberFormat.format(_value)} ${currency}`;
}

export function toNumber(
  _value: number,
  decimal = 2,
  locale = "it-it",
  options = {},
) {
  const numberFormat = new Intl.NumberFormat(locale, {
    maximumFractionDigits: decimal,
    ...options,
  });
  return numberFormat.format(_value);
}

export function toPercentage(_value: number, decimal = 2, locale = "it-it") {
  const numberFormat = Intl.NumberFormat(locale, {
    style: "percent",
    minimumFractionDigits: decimal,
  });
  return numberFormat.format(_value);
}
