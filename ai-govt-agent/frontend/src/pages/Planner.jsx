import { useState } from "react";
import { plannerAPI } from "../services/api";

function Planner() {
  const [goal, setGoal] = useState("");
  const [plan, setPlan] = useState("");

  const handleSubmit = async () => {
    const res = await plannerAPI(goal);
    setPlan(res.data.plan);
  };

  return (
    <div>
      <h2>Study Planner</h2>
      <input value={goal} onChange={(e) => setGoal(e.target.value)} />
      <button onClick={handleSubmit}>Plan</button>
      <p>{plan}</p>
    </div>
  );
}

export default Planner;