import api from "../api/axios";

export default function ItineraryItem({ item, tripId, onDelete }) {
  const handleDelete = async () => {
    await api.delete(`/trips/${tripId}/itinerary/${item.id}`);
    onDelete(item.id);
  };

  return (
    <div className="itinerary-item">
      <div className="itinerary-item-header">
        <strong>{item.title}</strong>
        <button onClick={handleDelete} className="btn-delete">
          ×
        </button>
      </div>
      {item.time && <span className="itinerary-time">{item.time}</span>}
      {item.location && <span className="itinerary-location">{item.location}</span>}
      {item.notes && <p className="itinerary-notes">{item.notes}</p>}
    </div>
  );
}
