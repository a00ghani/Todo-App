import pytest
from uuid import uuid4
from httpx import AsyncClient

@pytest.mark.asyncio
async def test_todo_crud_flow(client: AsyncClient):
    # 1. Register and Login
    email = f"todo_user_{uuid4()}@example.com"
    await client.post("/api/v1/auth/register", json={
        "email": email, "password": "password", "full_name": "Todo User"
    })
    
    login_res = await client.post("/api/v1/auth/login", data={
        "username": email, "password": "password"
    })
    token = login_res.json()["access_token"]
    headers = {"Authorization": f"Bearer {token}"}

    # 2. Create Todo
    create_res = await client.post(
        "/api/v1/todos/",
        json={"title": "Contract Test Task"},
        headers=headers
    )
    assert create_res.status_code == 200
    todo_id = create_res.json()["id"]

    # 3. Read Todo
    read_res = await client.get(f"/api/v1/todos/{todo_id}", headers=headers)
    assert read_res.status_code == 200
    assert read_res.json()["title"] == "Contract Test Task"

    # 4. List Todos
    list_res = await client.get("/api/v1/todos/", headers=headers)
    assert list_res.status_code == 200
    assert any(t["id"] == todo_id for t in list_res.json())

    # 5. Update Todo
    update_res = await client.patch(
        f"/api/v1/todos/{todo_id}",
        json={"is_completed": True, "title": "Updated Task"},
        headers=headers
    )
    assert update_res.status_code == 200
    assert update_res.json()["is_completed"] is True
    assert update_res.json()["title"] == "Updated Task"

    # 6. Delete Todo
    delete_res = await client.delete(f"/api/v1/todos/{todo_id}", headers=headers)
    assert delete_res.status_code == 204

    # 7. Verify Deleted
    verify_res = await client.get(f"/api/v1/todos/{todo_id}", headers=headers)
    assert verify_res.status_code == 404

@pytest.mark.asyncio
async def test_unauthenticated_access(client: AsyncClient):
    res = await client.get("/api/v1/todos/")
    assert res.status_code == 401
