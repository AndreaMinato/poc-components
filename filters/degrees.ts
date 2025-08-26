import { toNumber } from "./numbers";

export function celsiusToFahrenheit(
  _value: number,
  to: "°F" | "°C",
  decimals = 0,
) {
  if (_value == null) return null;
  let value = Number(_value);
  if (isNaN(value)) return null;

  if (to === "°F") {
    value = (value * 9) / 5 + 32;
  }
  return toNumber(value, decimals, "en-us", {
    minimumFractionDigits: decimals,
  });
}
