import { useState } from "react";
import { surveyData } from "../data/survey";
import ProgressBar from "./ProgressBar";
import Question from "./Question";
import StarRating from "./StarRating";
import TextArea from "./TextArea";

/*
  SURVEY COMPONENT ARCHITECTURE:

  STATE MANAGEMENT:
  - step: controls survey navigation
  - responses: single source of truth for all answers
  - submitted: toggles final UI state

  DATA FLOW:
  - Parent (Survey) owns all state
  - Child components receive data via props
  - Child events bubble upward via callbacks

  REACTIVITY MODEL:
  - State updates trigger full re-render
  - UI is derived from current state snapshot
*/

export default function Survey() {
  const [step, setStep] = useState(0);
  const [responses, setResponses] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const questions = surveyData.questions;
  const total = questions.length;
  const current = questions[step] || null;

  function updateAnswer(value) {
    if (!current) return;

    setResponses((prev) => ({
      ...prev,
      [current.id]: value
    }));
  }

  function isStepValid() {
    if (!current) return false;

    const answer = responses[current.id];

    if (current.type === "rating") return answer >= 1 && answer <= 5;
    if (current.type === "text") return typeof answer === "string" && answer.trim().length > 0;

    return Boolean(answer);
  }

  function next() {
    if (step < total - 1) setStep((prev) => prev + 1);
  }

  function back() {
    if (step > 0) setStep((prev) => prev - 1);
  }

  function submit() {
    const isComplete = questions.every((q) => {
      const answer = responses[q.id];

      if (q.type === "rating") return answer >= 1 && answer <= 5;
      if (q.type === "text") return answer?.trim()?.length > 0;
      return Boolean(answer);
    });

    if (!isComplete) {
      alert("Please complete all questions 🌸");
      return;
    }

    // SIDE EFFECT: simulated submission (would be API call in production)
    console.log("SpringBloom Feedback:", responses);

    setSubmitted(true);
  }

  function restart() {
    setStep(0);
    setResponses({});
    setSubmitted(false);
  }

  if (submitted) {
    return (
      <div className="survey-card thank-you-card">
        <div className="check-icon">🌸</div>
        <h2>Thank you!</h2>
        <p>Your feedback helps SpringBloom grow.</p>

        <button className="btn btn-primary" onClick={restart}>
          Submit Another Response
        </button>
      </div>
    );
  }

  if (!current) return null;

  return (
    <div className="survey-card">
      <ProgressBar current={step + 1} total={total} />

      <h2 className="question-title">{current.text}</h2>

      {current.type === "choice" && (
        <Question
          question={current}
          selectedValue={responses[current.id]}
          onSelect={updateAnswer}
        />
      )}

      {current.type === "rating" && (
        <StarRating
          value={responses[current.id] || 0}
          onChange={updateAnswer}
        />
      )}

      {current.type === "text" && (
        <TextArea
          value={responses[current.id] || ""}
          onChange={updateAnswer}
        />
      )}

      <div className="nav">
        <button className="btn btn-secondary" onClick={back} disabled={step === 0}>
          Back
        </button>

        {step === total - 1 ? (
          <button className="btn btn-primary" onClick={submit} disabled={!isStepValid()}>
            Send
          </button>
        ) : (
          <button className="btn btn-primary" onClick={next} disabled={!isStepValid()}>
            Next
          </button>
        )}
      </div>
    </div>
  );
}