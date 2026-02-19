from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from app.database import get_db
from app.models import User, Trip, ItineraryItem
from app.schemas import ItineraryItemCreate, ItineraryItemUpdate, ItineraryItemResponse
from app.dependencies import get_current_user

router = APIRouter(prefix="/api/trips/{trip_id}/itinerary", tags=["itinerary"])


def get_user_trip(trip_id: int, current_user: User, db: Session) -> Trip:
    trip = db.query(Trip).filter(Trip.id == trip_id, Trip.user_id == current_user.id).first()
    if not trip:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Trip not found")
    return trip


@router.get("/", response_model=list[ItineraryItemResponse])
def get_itinerary_items(
    trip_id: int,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    get_user_trip(trip_id, current_user, db)
    return (
        db.query(ItineraryItem)
        .filter(ItineraryItem.trip_id == trip_id)
        .order_by(ItineraryItem.day_number, ItineraryItem.time)
        .all()
    )


@router.post("/", response_model=ItineraryItemResponse, status_code=status.HTTP_201_CREATED)
def create_itinerary_item(
    trip_id: int,
    item_data: ItineraryItemCreate,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    get_user_trip(trip_id, current_user, db)
    item = ItineraryItem(**item_data.model_dump(), trip_id=trip_id)
    db.add(item)
    db.commit()
    db.refresh(item)
    return item


@router.put("/{item_id}", response_model=ItineraryItemResponse)
def update_itinerary_item(
    trip_id: int,
    item_id: int,
    item_data: ItineraryItemUpdate,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    get_user_trip(trip_id, current_user, db)
    item = db.query(ItineraryItem).filter(
        ItineraryItem.id == item_id, ItineraryItem.trip_id == trip_id
    ).first()
    if not item:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Item not found")
    for key, value in item_data.model_dump(exclude_unset=True).items():
        setattr(item, key, value)
    db.commit()
    db.refresh(item)
    return item


@router.delete("/{item_id}", status_code=status.HTTP_204_NO_CONTENT)
def delete_itinerary_item(
    trip_id: int,
    item_id: int,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    get_user_trip(trip_id, current_user, db)
    item = db.query(ItineraryItem).filter(
        ItineraryItem.id == item_id, ItineraryItem.trip_id == trip_id
    ).first()
    if not item:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Item not found")
    db.delete(item)
    db.commit()
