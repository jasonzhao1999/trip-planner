from datetime import date, datetime
from pydantic import BaseModel, EmailStr


# --- User schemas ---

class UserCreate(BaseModel):
    email: EmailStr
    name: str
    password: str


class UserResponse(BaseModel):
    id: int
    email: str
    name: str
    created_at: datetime

    model_config = {"from_attributes": True}


class Token(BaseModel):
    access_token: str
    token_type: str


class LoginRequest(BaseModel):
    email: EmailStr
    password: str


# --- Trip schemas ---

class TripCreate(BaseModel):
    title: str
    destination: str
    start_date: date
    end_date: date
    description: str | None = None


class TripUpdate(BaseModel):
    title: str | None = None
    destination: str | None = None
    start_date: date | None = None
    end_date: date | None = None
    description: str | None = None


class TripResponse(BaseModel):
    id: int
    title: str
    destination: str
    start_date: date
    end_date: date
    description: str | None
    created_at: datetime

    model_config = {"from_attributes": True}


# --- Itinerary item schemas ---

class ItineraryItemCreate(BaseModel):
    day_number: int
    title: str
    time: str | None = None
    location: str | None = None
    notes: str | None = None


class ItineraryItemUpdate(BaseModel):
    day_number: int | None = None
    title: str | None = None
    time: str | None = None
    location: str | None = None
    notes: str | None = None


class ItineraryItemResponse(BaseModel):
    id: int
    day_number: int
    title: str
    time: str | None
    location: str | None
    notes: str | None
    created_at: datetime

    model_config = {"from_attributes": True}


class TripDetailResponse(TripResponse):
    itinerary_items: list[ItineraryItemResponse] = []
