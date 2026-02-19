import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import api from "../api/axios";
import TripCard from "../components/TripCard";

export default function Dashboard() {
  const [trips, setTrips] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api
      .get("/trips/")
      .then((res) => setTrips(res.data))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <p>Loading...</p>;

  const now = new Date().toISOString().split("T")[0];
  const upcoming = trips.filter((t) => t.end_date >= now);
  const past = trips.filter((t) => t.end_date < now);

  return (
    <div className="dashboard">
      <div className="dashboard-header">
        <h2>My Trips</h2>
        <Link to="/trips/new" className="btn-primary">
          + New Trip
        </Link>
      </div>

      {trips.length === 0 ? (
        <p>No trips yet. Create your first trip!</p>
      ) : (
        <>
          {upcoming.length > 0 && (
            <section>
              <h3>Upcoming</h3>
              <div className="trip-grid">
                {upcoming.map((trip) => (
                  <TripCard key={trip.id} trip={trip} />
                ))}
              </div>
            </section>
          )}
          {past.length > 0 && (
            <section>
              <h3>Past Trips</h3>
              <div className="trip-grid">
                {past.map((trip) => (
                  <TripCard key={trip.id} trip={trip} />
                ))}
              </div>
            </section>
          )}
        </>
      )}
    </div>
  );
}
