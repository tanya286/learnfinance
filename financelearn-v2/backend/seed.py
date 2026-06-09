#!/usr/bin/env python3
# backend/seed.py
# Run once: python seed.py
from database import Base, engine, SessionLocal
import models
from auth_utils import hash_password

Base.metadata.create_all(bind=engine)
db = SessionLocal()

# ── Demo user ──────────────────────────────────────────────────────────────────
if not db.query(models.User).filter_by(email="demo@financelearn.com").first():
    db.add(models.User(
        name="Demo User",
        email="demo@financelearn.com",
        hashed_password=hash_password("demo1234"),
    ))

# ── Courses ────────────────────────────────────────────────────────────────────
courses_data = [
    {
        "title": "Personal Budgeting 101",
        "description": "Learn how to create and stick to a budget that actually works.",
        "category": "Budgeting",
        "level": "Beginner",
        "duration": "2h 15m",
        "rating": 4.8,
        "students": 1240,
        "is_free": True,
        "lessons": [
            {"title": "Why Budgeting Matters", "duration": "8:12", "order": 1, "content": "Budgeting is the foundation of financial health…"},
            {"title": "The 50/30/20 Rule", "duration": "12:45", "order": 2, "content": "Divide your income: 50% needs, 30% wants, 20% savings."},
            {"title": "Tracking Your Spending", "duration": "10:30", "order": 3, "content": "Use apps or spreadsheets to monitor every rupee."},
        ],
    },
    {
        "title": "Introduction to Investing",
        "description": "Understand stocks, mutual funds, SIPs, and how to start investing in India.",
        "category": "Investing",
        "level": "Beginner",
        "duration": "3h 40m",
        "rating": 4.9,
        "students": 3500,
        "is_free": True,
        "lessons": [
            {"title": "What Is Investing?", "duration": "9:00", "order": 1, "content": "Investing means putting your money to work for you."},
            {"title": "Stocks vs Mutual Funds", "duration": "14:20", "order": 2, "content": "Stocks are direct ownership; mutual funds pool money."},
            {"title": "Starting a SIP", "duration": "11:05", "order": 3, "content": "A Systematic Investment Plan lets you invest monthly."},
        ],
    },
    {
        "title": "Credit & Debt Management",
        "description": "Master your credit score, loans, and pay off debt strategically.",
        "category": "Credit",
        "level": "Intermediate",
        "duration": "2h 50m",
        "rating": 4.7,
        "students": 980,
        "is_free": False,
        "lessons": [
            {"title": "Understanding CIBIL Score", "duration": "10:00", "order": 1, "content": "Your CIBIL score ranges from 300 to 900."},
            {"title": "Good Debt vs Bad Debt", "duration": "12:30", "order": 2, "content": "Home loans can be good debt; credit card debt is bad."},
        ],
    },
]

for cd in courses_data:
    lessons_raw = cd.pop("lessons")
    if not db.query(models.Course).filter_by(title=cd["title"]).first():
        course = models.Course(**cd)
        db.add(course)
        db.flush()
        for l in lessons_raw:
            db.add(models.Lesson(course_id=course.id, **l))

# ── Quizzes ────────────────────────────────────────────────────────────────────
if not db.query(models.Quiz).filter_by(title="Budgeting Basics Quiz").first():
    quiz = models.Quiz(title="Budgeting Basics Quiz", description="Test your budgeting knowledge", time_limit=300)
    db.add(quiz)
    db.flush()
    questions = [
        ("What does the 50 in 50/30/20 refer to?", "Savings", "Needs", "Wants", "Investments", "b", "50% of income goes to needs like rent and groceries."),
        ("Which app is NOT commonly used for budgeting?", "Walnut", "MoneyView", "BHIM", "Splitwise", "c", "BHIM is a payments app, not a budgeting tool."),
        ("Emergency fund should cover how many months of expenses?", "1", "3-6", "12", "2", "b", "3–6 months is the standard recommendation."),
    ]
    for i, (text, a, b, c, d, correct, explanation) in enumerate(questions):
        db.add(models.QuizQuestion(
            quiz_id=quiz.id, text=text,
            option_a=a, option_b=b, option_c=c, option_d=d,
            correct=correct, explanation=explanation, order=i+1,
        ))

if not db.query(models.Quiz).filter_by(title="Investing Fundamentals").first():
    quiz2 = models.Quiz(title="Investing Fundamentals", description="How well do you know investing?", time_limit=420)
    db.add(quiz2)
    db.flush()
    q2 = [
        ("What is a SIP?", "Stock Investment Plan", "Systematic Investment Plan", "Savings Insurance Policy", "Secure Interest Payment", "b", "SIP = Systematic Investment Plan — invest fixed amounts regularly."),
        ("Which regulator oversees mutual funds in India?", "RBI", "IRDA", "SEBI", "NABARD", "c", "SEBI (Securities and Exchange Board of India) regulates mutual funds."),
    ]
    for i, (text, a, b, c, d, correct, explanation) in enumerate(q2):
        db.add(models.QuizQuestion(
            quiz_id=quiz2.id, text=text,
            option_a=a, option_b=b, option_c=c, option_d=d,
            correct=correct, explanation=explanation, order=i+1,
        ))

# ── Policies ───────────────────────────────────────────────────────────────────
policies_data = [
    {"title": "RBI Repo Rate Policy", "category": "Banking", "source": "RBI", "effective": "2024-04-01", "body": "The Reserve Bank of India sets the repo rate — the rate at which banks borrow from the RBI. As of 2024 it stands at 6.5%."},
    {"title": "SEBI Mutual Fund Regulations", "category": "Investment", "source": "SEBI", "effective": "2023-01-01", "body": "SEBI mandates all mutual funds to have a clear risk-o-meter, standardised categories, and TER caps."},
    {"title": "PM Jan Dhan Yojana", "category": "Government", "source": "Ministry of Finance", "effective": "2014-08-28", "body": "A national mission to provide affordable financial services — bank accounts, remittance, credit, insurance, pension — to low-income households."},
    {"title": "Consumer Protection Act 2019", "category": "Consumer", "source": "Ministry of Consumer Affairs", "effective": "2020-07-20", "body": "The Act provides for product liability, e-commerce regulations, and establishes the Central Consumer Protection Authority (CCPA)."},
]

for pd in policies_data:
    if not db.query(models.Policy).filter_by(title=pd["title"]).first():
        db.add(models.Policy(**pd))

db.commit()
db.close()
print("✅ Database seeded successfully!")
