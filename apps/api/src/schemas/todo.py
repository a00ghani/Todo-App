from typing import Optional
from uuid import UUID
from datetime import datetime
from pydantic import BaseModel

class TodoBase(BaseModel):
    title: str
    is_completed: bool = False

class TodoCreate(TodoBase):
    pass

class TodoUpdate(BaseModel):
    title: Optional[str] = None
    is_completed: Optional[bool] = None

class TodoRead(TodoBase):
    id: UUID
    user_id: UUID
    created_at: datetime
    updated_at: datetime
