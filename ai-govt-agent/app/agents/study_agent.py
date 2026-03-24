from app.services.llm_service import LLMService

class StudyAgent:
    def __init__(self):
        self.llm = LLMService()

    def handle(self, query):
        prompt = f"""
You are a Government Exam Tutor.

Explain the topic: "{query}"

STRICT RULES:
- Focus only on exam-relevant concepts
- Keep explanation simple and clear
- Include key points frequently asked in exams
- Add 2–3 example questions similar to previous year questions

FORMAT:
1. Concept Explanation
2. Key Points for Exam
3. Example Questions (MCQ style with answers)

Do NOT give unnecessary theory.
"""
        return self.llm.generate(prompt)