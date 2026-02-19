import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api from "../api/axios";
import ItineraryItem from "../components/ItineraryItem";

export default function TripDetail() {
  const { tripId } = useParams();
  const navigate = useNavigate();
  const [trip, setTrip] = useState(null);
  const [loading, setLoading] = useState(true);
  const [newItem, setNewItem] = useState({
    day_number: 1,
    title: "",
    time: "",
    location: "",
    notes: "",
  });

  useEffect(() => {
    api
      .get(`/trips/${tripId}`)
      .then((res) => setTrip(res.data))
      .catch(() => navigate("/dashboard"))
      .finally(() => setLoading(false));
  }, [tripId, navigate]);

  const handleAddItem = async (e) => {
    e.preventDefault();
    const res = await api.post(`/trips/${tripId}/itinerary/`, newItem);
    setTrip({
      ...trip,
      itinerary_items: [...trip.itinerary_items, res.data],
    });
    setNewItem({ day_number: newItem.day_number, title: "", time: "", location: "", notes: "" });
  };

  const handleDeleteItem = (itemId) => {
    setTrip({
      ...trip,
      itinerary_items: trip.itinerary_items.filter((i) => i.id !== itemId),
    });
  };

  const handleDeleteTrip = async () => {
    if (window.confirm("Are you sure you want to delete this trip?")) {
      await api.delete(`/trips/${tripId}`);
      navigate("/dashboard");
    }
  };

  if (loading) return <p>Loading...</p>;
  if (!trip) return <p>Trip not found.</p>;

  const startDate = new Date(trip.start_date).toLocaleDateString();
  const endDate = new Date(trip.end_date).toLocaleDateString();

  // Group items by day
  const itemsByDay = {};
  trip.itinerary_items.forEach((item) => {
    if (!itemsByDay[item.day_number]) {
      itemsByDay[item.day_number] = [];
    }
    itemsByDay[item.day_number].push(item);
  });

  return (
    <div className="trip-detail">
      <div className="trip-detail-header">
        <div>
          <h2>{trip.title}</h2>
          <p className="trip-destination">{trip.destination}</p>
          <p className="trip-dates">
            {startDate} — {endDate}
          </p>
          {trip.description && <p>{trip.description}</p>}
        </div>
        <button onClick={handleDeleteTrip} className="btn-danger">
          Delete Trip
        </button>
      </div>

      <hr />

      <h3>Itinerary</h3>

      {Object.keys(itemsByDay)
        .sort((a, b) => a - b)
        .map((day) => (
          <div key={day} className="day-group">
            <h4>Day {day}</h4>
            {itemsByDay[day].map((item) => (
              <ItineraryItem
                key={item.id}
                item={item}
                tripId={tripId}
                onDelete={handleDeleteItem}
              />
            ))}
          </div>
        ))}

      <div className="add-item-form">
        <h4>Add Activity</h4>
        <form onSubmit={handleAddItem}>
          <div className="form-row">
            <label className="day-label">Day</label>
            <input
              type="number"
              min="1"
              placeholder="1"
              value={newItem.day_number}
              onChange={(e) => setNewItem({ ...newItem, day_number: parseInt(e.target.value) })}
              required
              style={{ width: "80px" }}
            />
            <input
              type="text"
              placeholder="Activity title"
              value={newItem.title}
              onChange={(e) => setNewItem({ ...newItem, title: e.target.value })}
              required
            />
          </div>
          <div className="form-row">
            <input
              type="time"
              value={newItem.time}
              onChange={(e) => setNewItem({ ...newItem, time: e.target.value })}
            />
            <input
              type="text"
              placeholder="Location"
              value={newItem.location}
              onChange={(e) => setNewItem({ ...newItem, location: e.target.value })}
            />
          </div>
          <textarea
            placeholder="Notes (optional)"
            value={newItem.notes}
            onChange={(e) => setNewItem({ ...newItem, notes: e.target.value })}
          />
          <button type="submit">Add Activity</button>
        </form>
      </div>
    </div>
  );
}
