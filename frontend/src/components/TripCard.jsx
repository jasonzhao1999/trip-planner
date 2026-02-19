import { Link } from "react-router-dom";

export default function TripCard({ trip }) {
  const startDate = new Date(trip.start_date).toLocaleDateString();
  const endDate = new Date(trip.end_date).toLocaleDateString();

  return (
    <div className="trip-card">
      <h3>
        <Link to={`/trips/${trip.id}`}>{trip.title}</Link>
      </h3>
      <p className="trip-destination">{trip.destination}</p>
      <p className="trip-dates">
        {startDate} — {endDate}
      </p>
      {trip.description && <p className="trip-description">{trip.description}</p>}
    </div>
  );
}
