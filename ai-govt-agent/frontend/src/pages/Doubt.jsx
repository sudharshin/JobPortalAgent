import { useState } from "react";
import { doubtAPI } from "../services/api";

function Doubt() {
  const [query, setQuery] = useState("");
  const [response, setResponse] = useState("");

  const handleSubmit = async () => {
    const res = await doubtAPI(query);
    setResponse(res.data.response);
  };

  return (
    <div>
      <h2>Doubt Solver</h2>
      <input value={query} onChange={(e) => setQuery(e.target.value)} />
      <button onClick={handleSubmit}>Ask</button>
      <p>{response}</p>
    </div>
  );
}

export default Doubt;