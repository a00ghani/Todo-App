from typing import List
from uuid import UUID
from datetime import datetime
from sqlmodel.ext.asyncio.session import AsyncSession
from sqlmodel import select

from src.models.todo import Todo
from src.schemas.todo import TodoCreate, TodoUpdate

async def get_todos(session: AsyncSession, user_id: UUID) -> List[Todo]:
    statement = select(Todo).where(Todo.user_id == user_id).order_by(Todo.created_at.desc())
    result = await session.exec(statement)
    return result.all()

async def create_todo(session: AsyncSession, todo_create: TodoCreate, user_id: UUID) -> Todo:
    db_todo = Todo(
        **todo_create.model_dump(),
        user_id=user_id
    )
    session.add(db_todo)
    await session.commit()
    await session.refresh(db_todo)
    return db_todo

async def get_todo(session: AsyncSession, todo_id: UUID, user_id: UUID) -> Todo | None:
    statement = select(Todo).where(Todo.id == todo_id, Todo.user_id == user_id)
    result = await session.exec(statement)
    return result.first()

async def update_todo(session: AsyncSession, db_todo: Todo, todo_update: TodoUpdate) -> Todo:
    todo_data = todo_update.model_dump(exclude_unset=True)
    for key, value in todo_data.items():
        setattr(db_todo, key, value)
    
    db_todo.updated_at = datetime.utcnow()
    session.add(db_todo)
    await session.commit()
    await session.refresh(db_todo)
    return db_todo

async def delete_todo(session: AsyncSession, db_todo: Todo) -> None:
    await session.delete(db_todo)
    await session.commit()
