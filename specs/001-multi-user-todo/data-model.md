# Data Model: Multi-User Todo App

## Entities

### User
Represents a registered system user.

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `id` | UUID | Yes | Primary Key |
| `email` | String | Yes | Unique, Indexed |
| `password_hash` | String | Yes | Hashed credential |
| `full_name` | String | No | Display name |
| `created_at` | DateTime | Yes | Audit timestamp |
| `updated_at` | DateTime | Yes | Audit timestamp |

### Todo
Represents a task belonging to a specific user.

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `id` | UUID | Yes | Primary Key |
| `user_id` | UUID | Yes | Foreign Key -> User.id (Indexed) |
| `title` | String | Yes | Task description |
| `is_completed` | Boolean | Yes | Status (default: false) |
| `created_at` | DateTime | Yes | Audit timestamp |
| `updated_at` | DateTime | Yes | Audit timestamp |

## Relationships

- **User** (1) <-> (N) **Todo**
  - A User has many Todos.
  - A Todo belongs to exactly one User.
  - *Cascade Delete*: If a User is deleted, their Todos are deleted.

## Database Schema (SQLModel/SQLAlchemy)

```python
class User(SQLModel, table=True):
    id: UUID = Field(default_factory=uuid4, primary_key=True)
    email: str = Field(index=True, unique=True)
    password_hash: str
    todos: List["Todo"] = Relationship(back_populates="user")

class Todo(SQLModel, table=True):
    id: UUID = Field(default_factory=uuid4, primary_key=True)
    user_id: UUID = Field(foreign_key="user.id", index=True)
    title: str
    is_completed: bool = Field(default=False)
    user: "User" = Relationship(back_populates="todos")
```
