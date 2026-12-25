import bcrypt
from pydantic import BaseModel, EmailStr
from fastapi import HTTPException

class RegisterData(BaseModel):
    name: str
    email: EmailStr
    password: str
    role: str = "user"

@app.post("/register")
def register(data: RegisterData):

    existing_user = users_collection.find_one({
        "email": data.email.lower()
    })

    if existing_user:
        raise HTTPException(
            status_code=409,
            detail="Email already registered"
        )

    hashed_password = bcrypt.hashpw(
        data.password.encode("utf-8"),
        bcrypt.gensalt()
    ).decode("utf-8")

    user = {
        "name": data.name,
        "email": data.email.lower(),
        "password": hashed_password,
        "role": data.role
    }

    result = users_collection.insert_one(user)

    return {
        "message": "Registration successful",
        "userId": str(result.inserted_id)
    }