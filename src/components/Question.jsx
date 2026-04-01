import OptionCard from "./OptionCard";

export default function Question({ question, selectedValue, onSelect }) {
  if (!question?.options?.length) return null;
  
  return (
    <fieldset className="question-block">
      <legend className="sr-only">{question.text}</legend>

      <div className="options">
        {question.options.map((option) => (
          <OptionCard
            key={option.value}
            id={`${question.id}-${option.value}`}
            name={question.id}
            label={option.label}
            value={option.value}
            isSelected={selectedValue === option.value}
            onSelect={onSelect}
          />
        ))}
      </div>
    </fieldset>
  );
}