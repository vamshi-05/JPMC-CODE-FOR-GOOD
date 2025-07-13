import React from 'react';
import { useLocation } from 'react-router-dom';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext'; // Import useAuth
import axios from 'axios'; // Import axios

const API = import.meta.env.VITE_API_BASE_URL; // Access API base URL

const EventPage = () => {
  const location = useLocation();
  const { event } = location.state || {};
  const { user, token } = useAuth(); // Get user and token from AuthContext
  const navigate = useNavigate();

  if (!event) {
    return <div>No event data found.</div>;
  }

  const handleRegister = async () => {
    if (!user) {
      alert('Please log in to register for an event.');
      return;
    }

    try {
      const response = await axios.post(`${API}/events/register`, {
        eventId: event._id,
        userId: user._id,
      }, {
        headers: { Authorization: `Bearer ${token}` },
      });
      alert(response.data.message);
      // Optionally, update UI to reflect registration (e.g., disable button, show "Registered")
    } catch (error) {
      console.error('Error registering for event:', error);
      alert(error.response?.data?.message || 'Failed to register for the event.');
    }
  };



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
      {console.log('Event data:', event)}
        </div>
      </div>


      {event.volunteers?.includes(user?._id) && new Date(event.startTime) <= new Date() ? (
        <button
          className="mt-8 bg-red-500 hover:bg-red-700 text-white font-bold py-2 px-4 rounded"
          onClick={() => navigate('/addissue', { state: { event1: event } })}
        >
          Add Issue
        </button>
      ) : (
      <button
        onClick={handleRegister}
        className="mt-8 bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded"
      >
        Register for Event
      </button>
      )}
    </div>
  );
};

export default EventPage;
