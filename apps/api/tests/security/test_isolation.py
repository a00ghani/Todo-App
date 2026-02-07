import pytest
from uuid import uuid4
from httpx import AsyncClient

@pytest.mark.asyncio
async def test_todo_isolation(client: AsyncClient):
    email_a = f"user_a_{uuid4()}@example.com"
    email_b = f"user_b_{uuid4()}@example.com"
    
    # Register User A
    res_a = await client.post("/api/v1/auth/register", json={
        "email": email_a, "password": "password"
    })
    token_a = res_a.json()["access_token"]
    
    # Register User B
    res_b = await client.post("/api/v1/auth/register", json={
        "email": email_b, "password": "password"
    })
    token_b = res_b.json()["access_token"]
    
    # User A creates a todo
    res_todo = await client.post(
        "/api/v1/todos/", 
        json={"title": "Secret A"},
        headers={"Authorization": f"Bearer {token_a}"}
    )
    todo_id = res_todo.json()["id"]
    
    # User B tries to fetch User A's todo
    res_fetch = await client.get(
        f"/api/v1/todos/{todo_id}",
        headers={"Authorization": f"Bearer {token_b}"}
    )
    assert res_fetch.status_code == 404
    
    # User B tries to list todos
    res_list = await client.get(
        "/api/v1/todos/",
        headers={"Authorization": f"Bearer {token_b}"}
    )
    assert len(res_list.json()) == 0
