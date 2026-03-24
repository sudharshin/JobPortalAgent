import { useState } from "react";
import { mockTestAPI } from "../services/api";

function MockTest() {
  const [topic, setTopic] = useState("");
  const [questions, setQuestions] = useState([]);
  const [answers, setAnswers] = useState({});
  const [score, setScore] = useState(null);

  const handleSubmit = async () => {
    const res = await mockTestAPI(topic);

    let data = res.data.questions;

    if (Array.isArray(data)) {
      setQuestions(data);
    } 
    else if (typeof data === "string") {
      try {
        const parsed = JSON.parse(data);
        setQuestions(parsed);
      } catch (err) {
        console.log("Parsing text response...");

        const blocks = data.split(/Q\d+:/).filter(q => q.trim() !== "");

        const formatted = blocks.map((block) => {
          const lines = block.split("\n").filter(l => l.trim() !== "");

          const options = lines.slice(1, 5).map(opt => ({
            label: opt[0],        // A, B, C, D
            text: opt.substring(3) // remove "A) "
          }));

          const answerLine = lines.find(l =>
            l.toLowerCase().includes("answer")
          );

          return {
            question: lines[0],
            options,
            answer: answerLine?.split(":")[1]?.trim()
          };
        });

        setQuestions(formatted);
      }
    } 
    else {
      setQuestions([]);
    }

    setAnswers({});
    setScore(null);
  };

  const handleOptionChange = (qIndex, option) => {
    setAnswers({ ...answers, [qIndex]: option });
  };

  const calculateScore = () => {
    let correct = 0;

    questions.forEach((q, i) => {
      if (answers[i] === q.answer) {
        correct++;
      }
    });

    setScore(correct);
  };

  return (
    <div>
      <h2>Mock Test</h2>

      <input
        value={topic}
        onChange={(e) => setTopic(e.target.value)}
        placeholder="Enter topic"
      />

      <button onClick={handleSubmit}>Generate</button>

      <div>
        {questions.map((q, i) => (
          <div key={i} style={{ marginTop: "20px" }}>
            <p><b>Q{i + 1}: {q.question}</b></p>

            {q.options.map((opt, j) => (
              <div key={j}>
                <label>
                  <input
                    type="radio"
                    name={`question-${i}`}
                    value={opt.label}
                    onChange={() => handleOptionChange(i, opt.label)}
                  />
                  {opt.label}) {opt.text}
                </label>
              </div>
            ))}
          </div>
        ))}
      </div>

      {questions.length > 0 && (
        <button onClick={calculateScore}>Submit Test</button>
      )}

      {score !== null && (
        <h3>Your Score: {score} / {questions.length}</h3>
      )}
    </div>
  );
}

export default MockTest;