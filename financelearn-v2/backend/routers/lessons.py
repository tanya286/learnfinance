# backend/routers/lessons.py
from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from pydantic import BaseModel
from typing import Optional, List

from database import get_db
import models
from auth_utils import get_current_user

router = APIRouter()


class LessonOut(BaseModel):
    id: int
    course_id: int
    title: str
    content: Optional[str]
    video_url: Optional[str]
    duration: Optional[str]
    order: int

    class Config:
        from_attributes = True


class ProgressOut(BaseModel):
    lesson_id: int
    completed: bool


@router.get("/course/{course_id}", response_model=List[LessonOut])
def lessons_for_course(course_id: int, db: Session = Depends(get_db)):
    return (
        db.query(models.Lesson)
        .filter(models.Lesson.course_id == course_id)
        .order_by(models.Lesson.order)
        .all()
    )


@router.get("/{lesson_id}", response_model=LessonOut)
def get_lesson(lesson_id: int, db: Session = Depends(get_db)):
    lesson = db.query(models.Lesson).filter(models.Lesson.id == lesson_id).first()
    if not lesson:
        raise HTTPException(status_code=404, detail="Lesson not found")
    return lesson


@router.post("/{lesson_id}/complete", response_model=ProgressOut)
def mark_complete(
    lesson_id: int,
    db: Session = Depends(get_db),
    current_user: models.User = Depends(get_current_user),
):
    prog = (
        db.query(models.LessonProgress)
        .filter_by(user_id=current_user.id, lesson_id=lesson_id)
        .first()
    )
    if prog:
        prog.completed = True
    else:
        prog = models.LessonProgress(
            user_id=current_user.id, lesson_id=lesson_id, completed=True
        )
        db.add(prog)
    db.commit()
    return ProgressOut(lesson_id=lesson_id, completed=True)
