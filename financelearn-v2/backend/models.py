# backend/models.py
from sqlalchemy import (
    Column, Integer, String, Float, Boolean,
    ForeignKey, DateTime, Text
)
from sqlalchemy.orm import relationship
from sqlalchemy.sql import func
from database import Base


class User(Base):
    __tablename__ = "users"

    id            = Column(Integer, primary_key=True, index=True)
    name          = Column(String, nullable=False)
    email         = Column(String, unique=True, index=True, nullable=False)
    hashed_password = Column(String, nullable=False)
    is_active     = Column(Boolean, default=True)
    created_at    = Column(DateTime(timezone=True), server_default=func.now())

    enrollments   = relationship("Enrollment", back_populates="user")
    quiz_attempts = relationship("QuizAttempt", back_populates="user")
    progress      = relationship("LessonProgress", back_populates="user")


class Course(Base):
    __tablename__ = "courses"

    id          = Column(Integer, primary_key=True, index=True)
    title       = Column(String, nullable=False)
    description = Column(Text)
    category    = Column(String)          # e.g. "Budgeting", "Investing"
    level       = Column(String)          # "Beginner" / "Intermediate" / "Advanced"
    thumbnail   = Column(String)          # URL
    duration    = Column(String)          # e.g. "4h 30m"
    rating      = Column(Float, default=0.0)
    students    = Column(Integer, default=0)
    is_free     = Column(Boolean, default=True)
    created_at  = Column(DateTime(timezone=True), server_default=func.now())

    lessons     = relationship("Lesson", back_populates="course", order_by="Lesson.order")
    enrollments = relationship("Enrollment", back_populates="course")


class Lesson(Base):
    __tablename__ = "lessons"

    id          = Column(Integer, primary_key=True, index=True)
    course_id   = Column(Integer, ForeignKey("courses.id"), nullable=False)
    title       = Column(String, nullable=False)
    content     = Column(Text)
    video_url   = Column(String)
    duration    = Column(String)          # e.g. "12:30"
    order       = Column(Integer, default=0)

    course      = relationship("Course", back_populates="lessons")
    progress    = relationship("LessonProgress", back_populates="lesson")


class Enrollment(Base):
    __tablename__ = "enrollments"

    id          = Column(Integer, primary_key=True, index=True)
    user_id     = Column(Integer, ForeignKey("users.id"), nullable=False)
    course_id   = Column(Integer, ForeignKey("courses.id"), nullable=False)
    enrolled_at = Column(DateTime(timezone=True), server_default=func.now())

    user        = relationship("User", back_populates="enrollments")
    course      = relationship("Course", back_populates="enrollments")


class LessonProgress(Base):
    __tablename__ = "lesson_progress"

    id          = Column(Integer, primary_key=True, index=True)
    user_id     = Column(Integer, ForeignKey("users.id"), nullable=False)
    lesson_id   = Column(Integer, ForeignKey("lessons.id"), nullable=False)
    completed   = Column(Boolean, default=False)
    updated_at  = Column(DateTime(timezone=True), onupdate=func.now(), server_default=func.now())

    user        = relationship("User", back_populates="progress")
    lesson      = relationship("Lesson", back_populates="progress")


class Quiz(Base):
    __tablename__ = "quizzes"

    id          = Column(Integer, primary_key=True, index=True)
    course_id   = Column(Integer, ForeignKey("courses.id"), nullable=True)
    title       = Column(String, nullable=False)
    description = Column(Text)
    time_limit  = Column(Integer, default=600)   # seconds

    questions   = relationship("QuizQuestion", back_populates="quiz", order_by="QuizQuestion.order")
    attempts    = relationship("QuizAttempt", back_populates="quiz")


class QuizQuestion(Base):
    __tablename__ = "quiz_questions"

    id           = Column(Integer, primary_key=True, index=True)
    quiz_id      = Column(Integer, ForeignKey("quizzes.id"), nullable=False)
    text         = Column(Text, nullable=False)
    option_a     = Column(String)
    option_b     = Column(String)
    option_c     = Column(String)
    option_d     = Column(String)
    correct      = Column(String)    # "a" / "b" / "c" / "d"
    explanation  = Column(Text)
    order        = Column(Integer, default=0)

    quiz         = relationship("Quiz", back_populates="questions")


class QuizAttempt(Base):
    __tablename__ = "quiz_attempts"

    id          = Column(Integer, primary_key=True, index=True)
    user_id     = Column(Integer, ForeignKey("users.id"), nullable=False)
    quiz_id     = Column(Integer, ForeignKey("quizzes.id"), nullable=False)
    score       = Column(Float, default=0.0)      # percentage 0–100
    answers     = Column(Text)                    # JSON string of chosen answers
    completed_at = Column(DateTime(timezone=True), server_default=func.now())

    user        = relationship("User", back_populates="quiz_attempts")
    quiz        = relationship("Quiz", back_populates="attempts")


class Policy(Base):
    __tablename__ = "policies"

    id          = Column(Integer, primary_key=True, index=True)
    title       = Column(String, nullable=False)
    category    = Column(String)     # "Banking" / "Investment" / "Government" / "Consumer"
    body        = Column(Text)
    source      = Column(String)     # e.g. "RBI", "SEBI"
    effective   = Column(String)     # date string
    created_at  = Column(DateTime(timezone=True), server_default=func.now())
