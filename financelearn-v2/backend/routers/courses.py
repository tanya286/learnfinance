# backend/routers/courses.py
from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from pydantic import BaseModel
from typing import Optional, List

from database import get_db
import models
from auth_utils import get_current_user

router = APIRouter()


# ── Schemas ────────────────────────────────────────────────────────────────────
class CourseOut(BaseModel):
    id: int
    title: str
    description: Optional[str]
    category: Optional[str]
    level: Optional[str]
    thumbnail: Optional[str]
    duration: Optional[str]
    rating: float
    students: int
    is_free: bool

    class Config:
        from_attributes = True


class EnrollOut(BaseModel):
    message: str
    course_id: int


# ── Endpoints ──────────────────────────────────────────────────────────────────
@router.get("/", response_model=List[CourseOut])
def list_courses(
    category: Optional[str] = None,
    level: Optional[str] = None,
    db: Session = Depends(get_db),
):
    q = db.query(models.Course)
    if category:
        q = q.filter(models.Course.category == category)
    if level:
        q = q.filter(models.Course.level == level)
    return q.all()


@router.get("/{course_id}", response_model=CourseOut)
def get_course(course_id: int, db: Session = Depends(get_db)):
    course = db.query(models.Course).filter(models.Course.id == course_id).first()
    if not course:
        raise HTTPException(status_code=404, detail="Course not found")
    return course


@router.post("/{course_id}/enroll", response_model=EnrollOut)
def enroll(
    course_id: int,
    db: Session = Depends(get_db),
    current_user: models.User = Depends(get_current_user),
):
    course = db.query(models.Course).filter(models.Course.id == course_id).first()
    if not course:
        raise HTTPException(status_code=404, detail="Course not found")

    existing = (
        db.query(models.Enrollment)
        .filter_by(user_id=current_user.id, course_id=course_id)
        .first()
    )
    if existing:
        return EnrollOut(message="Already enrolled", course_id=course_id)

    db.add(models.Enrollment(user_id=current_user.id, course_id=course_id))
    course.students += 1
    db.commit()
    return EnrollOut(message="Enrolled successfully", course_id=course_id)


@router.get("/my/enrollments", response_model=List[CourseOut])
def my_enrollments(
    db: Session = Depends(get_db),
    current_user: models.User = Depends(get_current_user),
):
    enrollments = (
        db.query(models.Enrollment)
        .filter(models.Enrollment.user_id == current_user.id)
        .all()
    )
    return [e.course for e in enrollments]
