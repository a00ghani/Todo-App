from sqlmodel.ext.asyncio.session import AsyncSession
from sqlmodel import select

from src.models.user import User
from src.schemas.user import UserCreate
from src.core.security import get_password_hash

async def get_user_by_email(session: AsyncSession, email: str) -> User | None:
    statement = select(User).where(User.email == email)
    result = await session.exec(statement)
    return result.first()

async def create_user(session: AsyncSession, user_create: UserCreate) -> User:
    db_user = User(
        email=user_create.email,
        password_hash=get_password_hash(user_create.password),
        full_name=user_create.full_name
    )
    session.add(db_user)
    await session.commit()
    await session.refresh(db_user)
    return db_user
