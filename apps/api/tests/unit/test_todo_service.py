import pytest
from uuid import uuid4
from sqlmodel.ext.asyncio.session import AsyncSession
from src.services import todo_service
from src.schemas.todo import TodoCreate, TodoUpdate

@pytest.mark.asyncio
async def test_todo_service_crud(session: AsyncSession):
    user_id = uuid4()
    
    # Create
    todo = await todo_service.create_todo(session, TodoCreate(title="Test Task"), user_id)
    assert todo.title == "Test Task"
    assert todo.user_id == user_id
    
    # Get
    fetched = await todo_service.get_todo(session, todo.id, user_id)
    assert fetched.id == todo.id
    
    # Update
    updated = await todo_service.update_todo(session, fetched, TodoUpdate(is_completed=True))
    assert updated.is_completed is True
    
    # Delete
    await todo_service.delete_todo(session, updated)
    deleted = await todo_service.get_todo(session, todo.id, user_id)
    assert deleted is None
