# backend/routers/policies.py
from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from pydantic import BaseModel
from typing import Optional, List

from database import get_db
import models

router = APIRouter()


class PolicyOut(BaseModel):
    id: int
    title: str
    category: Optional[str]
    body: Optional[str]
    source: Optional[str]
    effective: Optional[str]

    class Config:
        from_attributes = True


@router.get("/", response_model=List[PolicyOut])
def list_policies(
    category: Optional[str] = None,
    db: Session = Depends(get_db),
):
    q = db.query(models.Policy)
    if category:
        q = q.filter(models.Policy.category == category)
    return q.all()


@router.get("/{policy_id}", response_model=PolicyOut)
def get_policy(policy_id: int, db: Session = Depends(get_db)):
    policy = db.query(models.Policy).filter(models.Policy.id == policy_id).first()
    if not policy:
        raise HTTPException(status_code=404, detail="Policy not found")
    return policy
