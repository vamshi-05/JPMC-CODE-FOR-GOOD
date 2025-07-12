import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';

const API = import.meta.env.VITE_API_BASE_URL;

const HistoryPage = () => {
  const { token } = useAuth();
  const [registeredEvents, setRegisteredEvents] = useState({
    upcoming: [],
    past: [],
  });
  const [attendedEvents, setAttendedEvents] = useState([]);

  useEffect(() => {
    const fetchEvents = async () => {
      try {
        const response = await fetch(`${API}/history`, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });
        const { registeredEvents, attendedEvents } = await response.json();

        const now = new Date();
        const upcoming = [];

        registeredEvents.forEach(event => {
          const eventDate = new Date(event.date);
            upcoming.push(event);
        });

        setRegisteredEvents({ upcoming });
        setAttendedEvents(attendedEvents);
      } catch (error) {
        console.error('Error fetching events:', error);
      }
    };

    if (token) {
      fetchEvents();
    }
  }, [token]);

  const EventCard = ({ event, type }) => (
    <div className="border p-4 rounded-lg shadow-md">
      <h3 className="text-lg font-bold">{event.name}</h3>
      <p className="text-sm text-gray-600">{event.description}</p>
      <p className="text-sm mt-1">📍 {event.location.address}</p>
      <p className="text-sm">🕒 {new Date(event.date).toLocaleString()}</p>
      <p className='mt-2 mb-2'>your training video : <a className='text-blue-600' href='https://youtube.com' target='_blank' rel='noopener noreferrer'>https://youtube.com</a></p>
      {type === 'registered' && (
        <p className="text-sm text-red-500">Status: Registered</p>
      )}
      {type === 'attended' && (
        <p className="text-sm text-green-600">Status: Attended</p>
      )}
    </div>
  );

  const Section = ({ title, events, type }) => (
    <div className="w-full max-w-4xl my-8">
      <h2 className="text-2xl font-bold mb-4">{title}</h2>
      {events.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {events.map(event => (
            <EventCard key={event._id} event={event} type={type} />
          ))}
        </div>
      ) : (
        <p className="text-gray-500">No events found.</p>
      )}
    </div>
  );

  return (
    <div className="flex flex-col items-center py-12 px-4 text-gray-900">
      <h1 className="text-3xl font-semibold mb-8">Your Event History</h1>

      <Section
        title="Your Upcoming Registered Events"
        events={registeredEvents.upcoming}
        type="registered"
      />
      <Section
        title="Attended Events"
        events={attendedEvents}
        type="attended"
      />
    </div>
  );
};

export default HistoryPage;
