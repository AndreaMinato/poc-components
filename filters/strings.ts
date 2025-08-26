export function maxLength(_value: string, _max = 80) {
  if (!_value) return "";
  if (_value.length > _max) _value = _value.substring(0, _max) + "...";
  return _value;
}
