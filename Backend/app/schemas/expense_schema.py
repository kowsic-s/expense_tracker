from pydantic import BaseModel
from datetime import date

class ExpenseCreate(BaseModel):
    amount: float
    category: str
    description: str | None = None
    expense_date: date

class ExpenseResponse(ExpenseCreate):
    id: int

    class Config:
        from_attributes = True
