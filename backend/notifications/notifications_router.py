from fastapi import APIRouter, Depends, HTTPException
from sqlmodel import Session, select
from typing import List

from auth.auth_handler import get_current_user
from database.models import Notification, NotificationCreate, NotificationUpdate, User
from database.session import get_session


router = APIRouter(tags=["notifications"])


@router.post("/", response_model=Notification)
def create_notification(
    payload: NotificationCreate,
    db: Session = Depends(get_session),
    current_user: User = Depends(get_current_user),
):
    notification = Notification.model_validate(payload, update={"user_id": current_user.id})
    db.add(notification)
    db.commit()
    db.refresh(notification)
    return notification


@router.get("/", response_model=List[Notification])
def list_notifications(
    db: Session = Depends(get_session),
    current_user: User = Depends(get_current_user),
):
    notifications = db.exec(
        select(Notification)
        .where(Notification.user_id == current_user.id)
        .order_by(Notification.created_at.desc())
    ).all()
    return notifications


@router.get("/{notification_id}", response_model=Notification)
def get_notification(
    notification_id: int,
    db: Session = Depends(get_session),
    current_user: User = Depends(get_current_user),
):
    notification = db.exec(
        select(Notification).where(
            Notification.id == notification_id,
            Notification.user_id == current_user.id,
        )
    ).first()
    if not notification:
        raise HTTPException(status_code=404, detail="Notification not found")
    return notification


@router.put("/{notification_id}", response_model=Notification)
def update_notification(
    notification_id: int,
    payload: NotificationUpdate,
    db: Session = Depends(get_session),
    current_user: User = Depends(get_current_user),
):
    notification = db.exec(
        select(Notification).where(
            Notification.id == notification_id,
            Notification.user_id == current_user.id,
        )
    ).first()
    if not notification:
        raise HTTPException(status_code=404, detail="Notification not found")

    updates = payload.model_dump(exclude_unset=True)
    for key, value in updates.items():
        setattr(notification, key, value)

    db.add(notification)
    db.commit()
    db.refresh(notification)
    return notification


@router.delete("/{notification_id}")
def delete_notification(
    notification_id: int,
    db: Session = Depends(get_session),
    current_user: User = Depends(get_current_user),
):
    notification = db.exec(
        select(Notification).where(
            Notification.id == notification_id,
            Notification.user_id == current_user.id,
        )
    ).first()
    if not notification:
        raise HTTPException(status_code=404, detail="Notification not found")

    db.delete(notification)
    db.commit()
    return {"detail": "Notification deleted successfully"}

