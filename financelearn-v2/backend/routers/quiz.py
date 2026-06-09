# backend/routers/quiz.py
import json
from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from pydantic import BaseModel
from typing import Optional, List, Dict

from database import get_db
import models
from auth_utils import get_current_user

router = APIRouter()


# ── Schemas ────────────────────────────────────────────────────────────────────
class QuestionOut(BaseModel):
    id: int
    text: str
    option_a: Optional[str]
    option_b: Optional[str]
    option_c: Optional[str]
    option_d: Optional[str]

    class Config:
        from_attributes = True


class QuizOut(BaseModel):
    id: int
    title: str
    description: Optional[str]
    time_limit: int
    questions: List[QuestionOut]

    class Config:
        from_attributes = True


class SubmitRequest(BaseModel):
    answers: Dict[int, str]   # { question_id: "a" | "b" | "c" | "d" }


class AttemptOut(BaseModel):
    quiz_id: int
    score: float
    correct: int
    total: int


# ── Endpoints ──────────────────────────────────────────────────────────────────
@router.get("/", response_model=List[QuizOut])
def list_quizzes(db: Session = Depends(get_db)):
    return db.query(models.Quiz).all()


@router.get("/{quiz_id}", response_model=QuizOut)
def get_quiz(quiz_id: int, db: Session = Depends(get_db)):
    quiz = db.query(models.Quiz).filter(models.Quiz.id == quiz_id).first()
    if not quiz:
        raise HTTPException(status_code=404, detail="Quiz not found")
    return quiz


@router.post("/{quiz_id}/submit", response_model=AttemptOut)
def submit_quiz(
    quiz_id: int,
    body: SubmitRequest,
    db: Session = Depends(get_db),
    current_user: models.User = Depends(get_current_user),
):
    quiz = db.query(models.Quiz).filter(models.Quiz.id == quiz_id).first()
    if not quiz:
        raise HTTPException(status_code=404, detail="Quiz not found")

    correct_count = 0
    for question in quiz.questions:
        chosen = body.answers.get(question.id)
        if chosen and chosen.lower() == question.correct.lower():
            correct_count += 1

    total = len(quiz.questions)
    score = (correct_count / total * 100) if total else 0

    attempt = models.QuizAttempt(
        user_id=current_user.id,
        quiz_id=quiz_id,
        score=score,
        answers=json.dumps(body.answers),
    )
    db.add(attempt)
    db.commit()

    return AttemptOut(quiz_id=quiz_id, score=score, correct=correct_count, total=total)


@router.get("/my/attempts")
def my_attempts(
    db: Session = Depends(get_db),
    current_user: models.User = Depends(get_current_user),
):
    attempts = (
        db.query(models.QuizAttempt)
        .filter(models.QuizAttempt.user_id == current_user.id)
        .all()
    )
    return [
        {
            "quiz_id": a.quiz_id,
            "score": a.score,
            "completed_at": a.completed_at,
        }
        for a in attempts
    ]
