# backend/main.py
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from database import Base, engine
from routers import auth, courses, lessons, quiz, policies

# Create all DB tables on startup
Base.metadata.create_all(bind=engine)

app = FastAPI(title="FinanceLearn API", version="1.0.0")

# Allow the React dev server to call the API
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Mount routers
app.include_router(auth.router,     prefix="/auth",     tags=["Auth"])
app.include_router(courses.router,  prefix="/courses",  tags=["Courses"])
app.include_router(lessons.router,  prefix="/lessons",  tags=["Lessons"])
app.include_router(quiz.router,     prefix="/quiz",     tags=["Quiz"])
app.include_router(policies.router, prefix="/policies", tags=["Policies"])


@app.get("/")
def root():
    return {"message": "FinanceLearn API is running"}
