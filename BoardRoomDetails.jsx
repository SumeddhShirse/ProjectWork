import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import './BoardRoomDetails.css';

const BoardRoomDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [room, setRoom] = useState(null);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  useEffect(() => {
    const mockRoom = {
      name: "Executive Board Room",
      pricePerHour: 1500,
      description: "Spacious board room with projector, AC, and whiteboard.",
      amenities: ["WiFi", "Projector", "Whiteboard", "AC"],
      imageUrls: [
        "https://via.placeholder.com/600x400?text=Room+1",
        "https://via.placeholder.com/600x400?text=Room+2"
      ]
    };
    setRoom(mockRoom);
  }, [id]);

  if (!room) return <div className="container">Room not found</div>;

  return (
    <div className="container">
      <div className="room-detail">
        <div className="room-images">
          <img
            src={room.imageUrls[currentImageIndex]}
            alt={room.name}
            className="main-image"
            onError={(e) => {
              e.target.src = 'https://via.placeholder.com/600x400?text=No+Image';
            }}
          />
          {room.imageUrls.length > 1 && (
            <div className="image-thumbnails">
              {room.imageUrls.map((url, index) => (
                <img
                  key={index}
                  src={url}
                  alt={`${room.name} ${index + 1}`}
                  className={currentImageIndex === index ? 'thumbnail active' : 'thumbnail'}
                  onClick={() => setCurrentImageIndex(index)}
                  onError={(e) => {
                    e.target.src = 'https://via.placeholder.com/100x100?text=No+Image';
                  }}
                />
              ))}
            </div>
          )}
        </div>

        <div className="room-info">
          <h1>{room.name}</h1>
          <p className="price">₹{room.pricePerHour}/hour</p>
          <div className="description">
            <h3>Description</h3>
            <p>{room.description}</p>
          </div>
          {room.amenities && room.amenities.length > 0 && (
            <div className="amenities">
              <h3>Amenities</h3>
              <ul>
                {room.amenities.map((amenity, index) => (
                  <li key={index}>{amenity}</li>
                ))}
              </ul>
            </div>
          )}
          <button
            className="btn btn-primary"
            onClick={() => navigate(`/book-room/${id || 1}`)}
          >
            Book Now
          </button>
        </div>
      </div>
    </div>
  );
};

export default BoardRoomDetail;