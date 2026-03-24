import { useState } from "react";
import { studyAPI } from "../services/api";

function Study() {
  const [query, setQuery] = useState("");
  const [response, setResponse] = useState("");

  const handleSubmit = async () => {
    const res = await studyAPI(query);
    setResponse(res.data.response);
  };

  return (
    <div>
      <h2>Study Assistant</h2>
      <input value={query} onChange={(e) => setQuery(e.target.value)} />
      <button onClick={handleSubmit}>Ask</button>
      <p>{response}</p>
    </div>
  );
}

export default Study;