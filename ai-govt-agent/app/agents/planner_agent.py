from app.core.llm import get_llm

class PlannerAgent:
    def __init__(self):
        self.llm = get_llm()

    def run(self, query):
        prompt = f"""
You are a Government Exam Preparation Expert.

Create a study plan for: "{query}"

STRICT RULES:
- Follow syllabus of SSC / TNPSC / UPSC (basic level)
- Divide into subjects: Aptitude, Reasoning, GK, Current Affairs
- Include:
  - Daily topics
  - Practice questions
  - Previous year questions (PYQs)
  - Revision

FORMAT:
Day 1:
  Topic:
  Practice:
  PYQs:
  Revision:

Day 2:
...

Make it practical and exam-oriented.
"""
        return self.llm.predict(prompt)