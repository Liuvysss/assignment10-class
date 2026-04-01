export const surveyData = {
  questions: [
    {
      id: "q1",
      type: "choice",
      text: "How would you rate your overall experience at SpringBloom?",
      options: [
        { value: "excellent", label: "Excellent" },
        { value: "good", label: "Good" },
        { value: "okay", label: "Okay" },
        { value: "poor", label: "Poor" }
      ]
    },
    {
      id: "q2",
      type: "choice",
      text: "How satisfied were you with the freshness of the flowers?",
      options: [
        { value: "very", label: "Very satisfied" },
        { value: "somewhat", label: "Somewhat satisfied" },
        { value: "not", label: "Not satisfied" }
      ]
    },
    {
      id: "q3",
      type: "rating",
      text: "Rate our customer service"
    },
    {
      id: "q4",
      type: "choice",
      text: "How likely are you to recommend SpringBloom?",
      options: [
        { value: "very_likely", label: "Very likely" },
        { value: "maybe", label: "Maybe" },
        { value: "unlikely", label: "Unlikely" }
      ]
    },
    {
      id: "q5",
      type: "choice",
      text: "Was our online store easy to navigate?",
      options: [
        { value: "yes", label: "Yes" },
        { value: "somewhat", label: "Somewhat" },
        { value: "no", label: "No" }
      ]
    },
    {
      id: "q6",
      type: "text",
      text: "Any suggestions for improving SpringBloom?"
    }
  ]
};