export default function Summary({ responses, questions, onEdit, onSubmit }) {
  return (
    <div className="summary">
      <h2>Review Your Answers</h2>

      <ul>
        {questions.map((q, index) => (
          <li key={q.id}>
            <strong>{q.text}</strong>

            <p>{responses[q.id] || "No response"}</p>

            <button onClick={() => onEdit(index)}>
              Edit
            </button>
          </li>
        ))}
      </ul>

      <button className="submit-btn" onClick={onSubmit}>
        Send
      </button>
    </div>
  );
}