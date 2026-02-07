from typing import List, Any
from uuid import UUID
from fastapi import APIRouter, Depends, HTTPException, status
from sqlmodel.ext.asyncio.session import AsyncSession

from src.core.db import get_session
from src.core.security import get_current_user
from src.models.user import User
from src.schemas.todo import TodoCreate, TodoRead, TodoUpdate
from src.services import todo_service

router = APIRouter()

@router.get("/", response_model=List[TodoRead])
async def read_todos(
    session: AsyncSession = Depends(get_session),
    current_user: User = Depends(get_current_user)
) -> Any:
    return await todo_service.get_todos(session, current_user.id)

@router.post("/", response_model=TodoRead)
async def create_todo(
    todo_in: TodoCreate,
    session: AsyncSession = Depends(get_session),
    current_user: User = Depends(get_current_user)
) -> Any:
    return await todo_service.create_todo(session, todo_in, current_user.id)

@router.get("/{id}", response_model=TodoRead)
async def read_todo(
    id: UUID,
    session: AsyncSession = Depends(get_session),
    current_user: User = Depends(get_current_user)
) -> Any:
    todo = await todo_service.get_todo(session, id, current_user.id)
    if not todo:
        raise HTTPException(status_code=404, detail="Todo not found")
    return todo

@router.patch("/{id}", response_model=TodoRead)
async def update_todo(
    id: UUID,
    todo_in: TodoUpdate,
    session: AsyncSession = Depends(get_session),
    current_user: User = Depends(get_current_user)
) -> Any:
    todo = await todo_service.get_todo(session, id, current_user.id)
    if not todo:
        raise HTTPException(status_code=404, detail="Todo not found")
    return await todo_service.update_todo(session, todo, todo_in)

@router.delete("/{id}", status_code=status.HTTP_204_NO_CONTENT)
async def delete_todo(
    id: UUID,
    session: AsyncSession = Depends(get_session),
    current_user: User = Depends(get_current_user)
):
    todo = await todo_service.get_todo(session, id, current_user.id)
    if not todo:
        raise HTTPException(status_code=404, detail="Todo not found")
    await todo_service.delete_todo(session, todo)
    return None
