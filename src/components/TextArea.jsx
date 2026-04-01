export default function TextArea({ value, onChange }) {
  return (
    <textarea
      className="textarea"
      value={value}
      onChange={(e) => onChange(e.target.value)}
      placeholder="Tell us your thoughts..."
      aria-label="Feedback text area"
    />
  );
}