from app.core.llm import get_llm

class MockAgent:
    def __init__(self):
        self.llm = get_llm()

    def run(self, query):
        prompt = f"""
You are an expert Indian Government Exam Question Setter.

TASK:
Generate 5 MCQs for the topic: "{query}"

STRICT INSTRUCTIONS:
- Follow SSC / TNPSC / UPSC exam pattern
- Questions must be concept-based and analytical
- Focus on frequently asked previous year question patterns
- Avoid generic or theoretical questions

FORMAT STRICTLY:
Q1: Question
A) Option
B) Option
C) Option
D) Option
Answer: A

Do NOT add explanation.
Do NOT change format.
"""
        return self.llm.predict(prompt)