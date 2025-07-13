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
  const backendURL = import.meta.env.VITE_API_BASE_URL;

  const event = {
    locationName: "City Beach",
    coordinator: "Alice Johnson",
    locationLink: "https://maps.google.com/?q=0,0",
  };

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
        (err) => alert("Location error: " + err.message),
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
      const token = localStorage.getItem("token");
      const formData = new FormData();

      selectedImages.forEach((file) => formData.append("images", file));
      formData.append("event", JSON.stringify(event));
      formData.append("location", JSON.stringify(locations[0]));
      formData.append("startedAt", startTime.toISOString());
      formData.append("title", selectedIssue);
      formData.append("description", description);
      formData.append("tags", selectedIssue);
      formData.append("eventId", event1?._id);

      await fetch(`${backendURL}/issues`, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
        },
        body: formData,
      });
      setDescription("");

      alert("Issue reported successfully!");
    } catch (err) {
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

  const styles = {
    container: {
      padding: "2rem",
      maxWidth: "900px",
      margin: "auto",
      fontFamily: "Segoe UI, sans-serif",
    },
    box: {
      backgroundColor: "#f9f9f9",
      padding: "1rem",
      margin: "1rem 0",
      borderRadius: "10px",
      boxShadow: "0 2px 6px rgba(0,0,0,0.05)",
    },
    button: {
      padding: "10px 16px",
      backgroundColor: "#007bff",
      color: "white",
      border: "none",
      borderRadius: "6px",
      cursor: "pointer",
      marginTop: "1rem",
    },
    disabledButton: {
      backgroundColor: "#6c757d",
      cursor: "not-allowed",
    },
    input: {
      width: "100%",
      padding: "0.6rem",
      marginTop: "0.5rem",
      marginBottom: "1rem",
      borderRadius: "6px",
      border: "1px solid #ccc",
      fontSize: "1rem",
    },
    imagePreview: {
      display: "flex",
      flexWrap: "wrap",
      gap: "1rem",
    },
    imageBox: {
      position: "relative",
    },
    image: {
      width: "100px",
      borderRadius: "6px",
      boxShadow: "0 2px 5px rgba(0,0,0,0.1)",
    },
    removeBtn: {
      position: "absolute",
      top: "-8px",
      right: "-8px",
      backgroundColor: "red",
      color: "white",
      borderRadius: "50%",
      fontSize: "0.75rem",
      padding: "2px 6px",
      border: "none",
      cursor: "pointer",
    },
  };

  return (
    <div style={styles.container}>
      <h1>Event Tracking</h1>

      <div style={styles.box}>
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
        style={{
          ...styles.button,
          ...(startTime ? styles.disabledButton : {}),
        }}
      >
        {startTime
          ? `Started at: ${startTime.toLocaleTimeString()}`
          : "🚀 Start Event"}
      </button>

      {startTime && (
        <>
          <h3>⏱️ Elapsed Time: {getElapsedTime()}</h3>

          <div style={{ margin: "20px 0" }}>
            <LiveMap locations={locations} />
          </div>

          <div style={styles.box}>
            <h4>🕒 Duration: {Math.floor((currentTime - startTime) / 1000)}s</h4>
            <ul>
              {locations.map((loc, index) => (
                <li key={index}>
                  {loc.timestamp}: {loc.latitude.toFixed(5)}, {loc.longitude.toFixed(5)}
                </li>
              ))}
            </ul>
          </div>

          <div style={styles.box}>
            <h4>⚠️ Report an Issue</h4>
            <select
              value={selectedIssue}
              onChange={(e) => setSelectedIssue(e.target.value)}
              style={styles.input}
            >
              <option value="">Select an issue type...</option>
              {issues.map((issue, idx) => (
                <option key={idx} value={issue}>
                  {issue}
                </option>
              ))}
            </select>
            <input
              type="text"
              placeholder="Description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              style={styles.input}
            />
          </div>

          <div style={styles.box}>
            <h4>📸 Upload Photos</h4>
            <input type="file" multiple accept="image/*" required onChange={handleImageChange} />
            <div style={styles.imagePreview}>
              {selectedImages.map((img, idx) => (
                <div key={idx} style={styles.imageBox}>
                  <img src={URL.createObjectURL(img)} alt={`preview-${idx}`} style={styles.image} />
                  <button onClick={() => removeImage(idx)} style={styles.removeBtn}>
                    ×
                  </button>
                </div>
              ))}
            </div>
          </div>

          <button onClick={handleEnd} style={styles.button}>
            🏁 End Event & Submit Data
          </button>
        </>
      )}
    </div>
  );
};

const LiveMap = ({ locations }) => {
  const map = useMapUpdater(locations);

  return (
    <MapContainer
      center={locations.length > 0 ? [locations[0].latitude, locations[0].longitude] : [0, 0]}
      zoom={15}
      scrollWheelZoom
      style={{ height: "400px", width: "100%", borderRadius: "10px", overflow: "hidden" }}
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
  );
};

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
