import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const API = import.meta.env.VITE_API_BASE_URL;

const Dashboard = () => {
  const { token } = useAuth();
  const [currentEvents, setCurrentEvents] = useState([]);
  const [nearbyUpcomingEvents, setNearbyUpcomingEvents] = useState([]);

  const userLocation = { latitude: 12.8443, longitude: 77.663 }; // Hardcoded location

  const getDistanceInKm = (lat1, lon1, lat2, lon2) => {
    const toRad = deg => (deg * Math.PI) / 180;
    const R = 6371; // Earth's radius in km
    const dLat = toRad(lat2 - lat1);
    const dLon = toRad(lon2 - lon1);
    const a =
      Math.sin(dLat / 2) ** 2 +
      Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLon / 2) ** 2;
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    return R * c;
  };

  useEffect(() => {
    const fetchEvents = async () => {
      try {
        const res = await fetch(`${API}/events`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        const { current = [], upcoming = [] } = await res.json();

        console.log('Fetched current events:', res.json());

        setCurrentEvents(current);

        console.log('Current events:', current);

        const nearby = upcoming.filter(event => {
          const [lon, lat] = event.location.coordinates;
          const dist = getDistanceInKm(
            userLocation.latitude,
            userLocation.longitude,
            lat,
            lon
          );
          return dist <= 100;
        });

        console.log('Nearby events:', nearby);

        setNearbyUpcomingEvents(nearby);
      } catch (err) {
        console.error('Failed to fetch events:', err);
      }
    };

    if (token) fetchEvents();
  }, [token]);

  const EventCard = ({ event }) => {
    const navigate = useNavigate();

    const handleClick = () => {
      navigate(`/events/${event._id}`, { state: { event } });
    };

    return (
      <div
        className="border p-4 rounded-md shadow bg-white cursor-pointer"
        onClick={handleClick}
      >
        <h3 className="font-semibold text-lg">{event.name}</h3>
        <p className="text-sm text-gray-600">{event.description}</p>
        <p className="text-sm mt-1">📍 {event.location.address}</p>
        <p className="text-sm">🕒 {new Date(event.startTime).toLocaleString()}</p>
        <p className="text-sm text-gray-500 mt-1">Seats: {event.seats}</p>
      </div>
    );
  };

  const Section = ({ title, events }) => (
    <div className="w-full max-w-4xl my-8">
      <h2 className="text-2xl font-bold mb-4">{title}</h2>
      {events.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {events.map(event => (
            <EventCard key={event._id} event={event} />
          ))}
        </div>
      ) : (
        <p className="text-gray-500">No events found.</p>
      )}
    </div>
  );

  return (
    <div className="flex flex-col items-center py-12 px-4 text-gray-900">
      <h1 className="text-3xl font-semibold mb-2">Hello 👋</h1>
      <p className="text-gray-600 text-sm mb-8">Your event dashboard</p>

      {currentEvents.length > 0 ? (
        <Section title="Ongoing Events" events={currentEvents} />
      ) : (
        <p className="text-xl text-gray-700 mb-6">No current events. Look out for nearby events!</p>
      )}

      <Section title="Nearby Upcoming Events (within 2 km)" events={nearbyUpcomingEvents} />
    </div>
  );
};

export default Dashboard;
