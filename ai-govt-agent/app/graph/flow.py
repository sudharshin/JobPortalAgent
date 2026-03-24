from langgraph.graph import StateGraph, END
from app.models.state import AgentState

from app.agents.study_agent import StudyAgent
from app.agents.mock_agent import MockAgent
from app.agents.planner_agent import PlannerAgent
from app.agents.job_agent import JobAgent

study = StudyAgent()
mock = MockAgent()
planner = PlannerAgent()
job = JobAgent()

def router(state):
    q = state["query"].lower()

    if "job" in q:
        return "job"
    elif "test" in q:
        return "mock"
    elif "plan" in q:
        return "planner"
    else:
        return "study"

def study_node(state):
    return {"response": study.run(state["query"])}

def mock_node(state):
    return {"response": mock.run(state["query"])}

def planner_node(state):
    return {"response": planner.run(state["query"])}

def job_node(state):
    return {"response": job.run(state["query"])}

builder = StateGraph(AgentState)

builder.add_node("router", lambda state: state)
builder.add_node("study", study_node)
builder.add_node("mock", mock_node)
builder.add_node("planner", planner_node)
builder.add_node("job", job_node)

builder.set_entry_point("router")

builder.add_conditional_edges(
    "router",
    router,
    {
        "study": "study",
        "mock": "mock",
        "planner": "planner",
        "job": "job"
    }
)

builder.add_edge("study", END)
builder.add_edge("mock", END)
builder.add_edge("planner", END)
builder.add_edge("job", END)

graph = builder.compile()