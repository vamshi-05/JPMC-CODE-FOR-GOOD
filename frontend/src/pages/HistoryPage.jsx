import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';

const HistoryPage = () => {
  const { token } = useAuth();
  const [events, setEvents] = useState([]);

  useEffect(() => {
    const fetchEvents = async () => {
      try {
        const response = await fetch('/api/history/registered', {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });
        const data = await response.json();
        setEvents(data);
      } catch (error) {
        console.error('Error fetching events:', error);
      }
    };

    if (token) {
      fetchEvents();
    }
  }, [token]);

  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">History</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {events.map(event => (
          <div key={event._id} className="border p-4 rounded-lg">
            <h2 className="text-lg font-bold">{event.title}</h2>
            <p>{event.description}</p>
            <p className="text-sm text-gray-500">Date: {new Date(event.date).toLocaleDateString()}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default HistoryPage;
