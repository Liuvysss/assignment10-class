export default function OptionCard({
  id,
  name,
  label,
  value,
  isSelected,
  onSelect
}) {
  function handleChange() {
    onSelect(value);
  }

  return (
    <label className={`option-card ${isSelected ? "selected" : ""}`}>
      <input
        id={id}
        type="radio"
        name={name}
        value={value}
        checked={isSelected}
        onChange={handleChange}
      />
      {label}
    </label>
  );
}