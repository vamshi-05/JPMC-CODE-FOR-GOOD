import React, { useState, useEffect, useRef } from "react";
import {
  MapContainer,
  TileLayer,
  Marker,
  Popup,
  Polyline,
  useMap,
} from "react-leaflet";
import "leaflet/dist/leaflet.css";

import { useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const AddIssue = () => {
  const [startTime, setStartTime] = useState(null);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [currentTime, setCurrentTime] = useState(null);
  const [selectedIssue, setSelectedIssue] = useState("");
  const [locations, setLocations] = useState([]);
  const [selectedImages, setSelectedImages] = useState([]);
  const watchIdRef = useRef(null);
     const location = useLocation();
      const { event1 } = location.state || {};
  const event = {
    locationName: "City Beach",
    coordinator: "Alice Johnson",
    locationLink: "https://maps.google.com/?q=0,0",
  };

  const backendURL = import.meta.env.VITE_API_BASE_URL;

  const handleStart = () => {
    const now = new Date();
    setStartTime(now);
    setCurrentTime(now);

    if (navigator.geolocation) {
      watchIdRef.current = navigator.geolocation.watchPosition(
        (pos) => {
          const newLocation = {
            timestamp: new Date().toISOString(),
            latitude: pos.coords.latitude,
            longitude: pos.coords.longitude,
          };
          setLocations((prev) => [...prev, newLocation]);
          const token = localStorage.getItem("token");
          fetch(`${backendURL}/api/issues`, {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
              Authorization: `Bearer ${token}`,
            },
            body: JSON.stringify({ event, location: newLocation }),
          }).catch((err) => console.error("Failed to send location:", err));
        },
        (err) => {
          console.error("Location error: " + err.message);
          alert("Location error: " + err.message);
        },
        { enableHighAccuracy: true, maximumAge: 10000, timeout: 5000 }
      );
    } else {
      alert("Geolocation is not supported by your browser.");
    }
  };

  const handleEnd = async () => {
    if (watchIdRef.current !== null) {
      navigator.geolocation.clearWatch(watchIdRef.current);
      watchIdRef.current = null;
    }

    try {
      console.log(selectedImages);
      const token = localStorage.getItem("token");
      const formData = new FormData();

      // Append images
      selectedImages.forEach((file) => {
        formData.append("images", file); // 🔑 this name must match multer's field name
      });

      // Append other JSON data
      formData.append("event", JSON.stringify(event));
      formData.append("location", JSON.stringify(locations[0]));
      formData.append("startedAt", startTime.toISOString());
      formData.append("title", selectedIssue);
      formData.append("description", description);
      formData.append("tags", selectedIssue);
      formData.append("eventId", event1._id);

      console.log(event1._id, "Event ID");

      await fetch(`${backendURL}/issues`, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
        },
        body: formData
      });

      //   if (selectedImages.length > 0) {
      //     const formData = new FormData();
      //     selectedImages.forEach((file) => formData.append("images", file));
      //     formData.append("event", JSON.stringify(event));

      //     await fetch(`${backendURL}/api/upload-images`, {
      //       method: "POST",
      //       body: formData,
      //     });
      //   }

      alert("Event ended, data and images sent to backend!");
    } catch (err) {
      console.error("Failed to end event:", err);
      alert("Failed to send event data: " + err.message);
    } finally {
      setStartTime(null);
      setCurrentTime(null);
      setLocations([]);
      setSelectedImages([]);
      setSelectedIssue("");
    }
  };

  useEffect(() => {
    if (!startTime) return;

    const interval = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(interval);
  }, [startTime]);

  const getElapsedTime = () => {
    if (!startTime || !currentTime) return "00:00";
    const diff = Math.floor((currentTime - startTime) / 1000);
    const minutes = String(Math.floor(diff / 60)).padStart(2, "0");
    const seconds = String(diff % 60).padStart(2, "0");
    return `${minutes}:${seconds}`;
  };

  const handleImageChange = (e) => {
    if (e.target.files) {
      setSelectedImages((prev) => [...prev, ...Array.from(e.target.files)]);
    }
  };

  const removeImage = (index) => {
    setSelectedImages((prev) => prev.filter((_, i) => i !== index));
  };

  const issues = ["Pavement", "Tiles", "Lighting", "Trash", "Other"];

  return (
    <div style={{ padding: 20 }}>
      <h1>Event Tracking</h1>

      <div>
        <p>
          📍 Location:{" "}
          <a href={event.locationLink} target="_blank" rel="noreferrer">
            {event.locationName}
          </a>
        </p>
        <p>👤 Coordinator: {event.coordinator}</p>
      </div>

      <button
        onClick={handleStart}
        disabled={!!startTime}
        style={{ margin: "10px", padding: "10px" }}
      >
        {startTime
          ? `Started at: ${startTime.toLocaleTimeString()}`
          : "🚀 Start Event"}
      </button>

      {startTime && (
        <>
          <h3>⏱️ Elapsed Time: {getElapsedTime()}</h3>

          <LiveMap locations={locations} />

          <div>
            <h4>🕒 Tracking Duration:</h4>
            <p>
              {startTime && currentTime
                ? `${Math.floor((currentTime - startTime) / 1000)} seconds`
                : "0 seconds"}
            </p>
          </div>

          <ul>
            {locations.map((loc, index) => (
              <li key={index}>
                {loc.timestamp}: {loc.latitude.toFixed(5)},{" "}
                {loc.longitude.toFixed(5)}
              </li>
            ))}
          </ul>

          <div>
            <h4>⚠️ Report an Issue</h4>
            <select
              value={selectedIssue}
              onChange={(e) => setSelectedIssue(e.target.value)}
            >
              <option value="">Select an issue type...</option>
              {issues.map((issue, idx) => (
                <option key={idx} value={issue}>
                  {issue}
                </option>
              ))}
            </select>
          </div>

          <div>
            <input
              type="text"
              placeholder="Description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
            />
          </div>

          <div>
            <h4>📸 Upload Photos</h4>
            <input
              type="file"
              multiple
              accept="image/*"
              onChange={handleImageChange}
            />
            <div>
              {selectedImages.map((img, idx) => (
                <div key={idx}>
                  <img
                    src={URL.createObjectURL(img)}
                    alt={`preview-${idx}`}
                    width={100}
                  />
                  <button onClick={() => removeImage(idx)}>Remove</button>
                </div>
              ))}
            </div>
          </div>

          <button
            onClick={handleEnd}
            style={{ marginTop: "20px", padding: "10px" }}
          >
            🏁 End Event & Submit Data
          </button>
        </>
      )}
    </div>
  );
};

// 📍 Component to show live location map
const LiveMap = ({ locations }) => {
  const map = useMapUpdater(locations);

  return (
    <div style={{ height: "400px", width: "100%", margin: "20px 0" }}>
      <MapContainer
        center={
          locations.length > 0
            ? [locations[0].latitude, locations[0].longitude]
            : [0, 0]
        }
        zoom={15}
        scrollWheelZoom
        style={{ height: "100%", width: "100%" }}
      >
        <TileLayer
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          attribution="&copy; <a href='https://www.openstreetmap.org/copyright'>OpenStreetMap</a>"
        />
        {locations.map((loc, index) => (
          <Marker key={index} position={[loc.latitude, loc.longitude]}>
            <Popup>
              {loc.timestamp} <br />
              {loc.latitude.toFixed(5)}, {loc.longitude.toFixed(5)}
            </Popup>
          </Marker>
        ))}
        {locations.length > 1 && (
          <Polyline
            positions={locations.map((loc) => [loc.latitude, loc.longitude])}
            pathOptions={{ color: "blue", weight: 4 }}
          />
        )}
      </MapContainer>
    </div>
  );
};

// 📍 Hook to keep the map centered as user moves
const useMapUpdater = (locations) => {
  const mapRef = useRef();

  const MapUpdater = () => {
    const map = useMap();
    useEffect(() => {
      mapRef.current = map;
    }, [map]);

    useEffect(() => {
      if (locations.length > 0) {
        const latest = locations[locations.length - 1];
        map.setView([latest.latitude, latest.longitude], map.getZoom());
      }
    }, [locations]);

    return null;
  };

  return <MapUpdater />;
};

export default AddIssue;
