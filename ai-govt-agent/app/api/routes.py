from fastapi import APIRouter
from pydantic import BaseModel
from app.agents.study_agent import StudyAgent

router = APIRouter()

# Request Models
class QueryRequest(BaseModel):
    query: str

class PlanRequest(BaseModel):
    goal: str

study_agent = StudyAgent()

# Study Endpoint
@router.post("/study")
def study(req: QueryRequest):
    result = study_agent.handle(req.query)
    return {"response": result}

# Doubt Endpoint
@router.post("/doubt")
def doubt(req: QueryRequest):
    result = study_agent.handle(f"Answer this doubt clearly: {req.query}")
    return {"response": result}

# Mock Test
@router.post("/mock-test")
def mock_test(req: QueryRequest):
    result = study_agent.handle(
        f"""
        Generate 5 multiple choice questions (MCQs) for the topic: {req.query}.

        Strict format:

        Q1: Question
        A) Option
        B) Option
        C) Option
        D) Option
        Answer: Correct option

        Do not explain. Only give MCQs.
        """
    )
    return {"questions": result}

# Planner
@router.post("/planner")
def planner(req: PlanRequest):
    result = study_agent.handle(f"Create a study plan: {req.goal}")
    return {"plan": result}