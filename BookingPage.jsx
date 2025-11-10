import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import './BoardRoomDetails.css';

const BookingPage = () => {
  const { id } = useParams();
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);
  const [slots, setSlots] = useState([]);
  const [selectedSlot, setSelectedSlot] = useState(null);

  useEffect(() => {
    const generateSlots = () => {
      const slotList = [];
      for (let hour = 9; hour < 21; hour++) {
        slotList.push({
          startTime: `${hour.toString().padStart(2, '0')}:00`,
          endTime: `${(hour + 1).toString().padStart(2, '0')}:00`,
          available: true
        });
      }
      setSlots(slotList);
    };
    generateSlots();
  }, []);

  const handlePay = () => {
    alert(`Paying for slot ${selectedSlot?.startTime} on ${selectedDate}`);
  };

  return (
    <div className="container">
      <h2>Select Date and Time Slot</h2>
      <div className="form-group">
        <label>Select Date</label>
        <input
          type="date"
          value={selectedDate}
          onChange={(e) => setSelectedDate(e.target.value)}
          min={new Date().toISOString().split('T')[0]}
        />
      </div>

      <div className="slots-container">
        <h4>Available Time Slots</h4>
        <div className="slots-grid">
          {slots.map((slot, index) => (
            <div
              key={index}
              className={`slot ${slot.available ? 'available' : 'booked'} ${
                selectedSlot === slot ? 'selected' : ''
              }`}
              onClick={() => slot.available && setSelectedSlot(slot)}
            >
              {slot.startTime} - {slot.endTime}
            </div>
          ))}
        </div>
      </div>

      <button
        onClick={handlePay}
        className="btn btn-success"
        disabled={!selectedSlot}
      >
        Pay Now
      </button>
    </div>
  );
};

export default BookingPage;