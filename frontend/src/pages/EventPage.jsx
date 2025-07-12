import React from 'react';
import { useLocation } from 'react-router-dom';

const EventPage = () => {
  const location = useLocation();
  const { event } = location.state || {};

  if (!event) {
    return <div>No event data found.</div>;
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-4">{event.name}</h1>
      <p className="text-gray-600 mb-4">{event.description}</p>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <p className="font-semibold">Date:</p>
          <p>{new Date(event.startTime).toLocaleDateString()}</p>
        </div>
        <div>
          <p className="font-semibold">Time:</p>
          <p>{new Date(event.startTime).toLocaleTimeString()}</p>
        </div>
        <div>
          <p className="font-semibold">Location:</p>
          <p>{event.location.address}</p>
        </div>
        <div>
          <p className="font-semibold">Organizer:</p>
          <p>{event.organizer}</p>
        </div>
      </div>
    </div>
  );
};

export default EventPage;
