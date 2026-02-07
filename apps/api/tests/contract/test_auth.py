import pytest
from uuid import uuid4
from httpx import AsyncClient

@pytest.mark.asyncio
async def test_register_new_user(client: AsyncClient):
    email = f"test_{uuid4()}@example.com"
    payload = {
        "email": email,
        "password": "securepassword",
        "full_name": "Test User"
    }
    response = await client.post("/api/v1/auth/register", json=payload)
    assert response.status_code == 200 # or 201
    data = response.json()
    assert data["email"] == payload["email"]
    assert "id" in data
    assert "access_token" in data

@pytest.mark.asyncio
async def test_login_user(client: AsyncClient):
    email = f"login_{uuid4()}@example.com"
    # First register (or assume fixture)
    payload = {
        "email": email,
        "password": "securepassword"
    }
    await client.post("/api/v1/auth/register", json=payload)

    # Then login
    response = await client.post("/api/v1/auth/login", data={"username": email, "password": "securepassword"})
    assert response.status_code == 200
    data = response.json()
    assert "access_token" in data
    assert data["token_type"] == "bearer"
