from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

# 👇 import your router correctly
from app.api.routes import router

app = FastAPI()

# ✅ CORS (for React frontend)
origins = [
    "http://localhost:5173",
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# ✅ VERY IMPORTANT (this fixes your 404)
app.include_router(router)

# Optional root check
@app.get("/")
def home():
    return {"message": "API is running"}