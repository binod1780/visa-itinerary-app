import React, { useState } from 'react';

const PassengerForm = ({ flight, onGeneratePDF }) => {
  const [passenger, setPassenger] = useState({
    firstName: '',
    lastName: '',
    passportNumber: '',
    travelDate: flight.departure.scheduled.split('T')[0] // Default to flight date
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    onGeneratePDF(passenger);
  };

  return (
    <div className="bg-white p-6 rounded-lg shadow-lg mt-6 border-t-4 border-blue-600">
      <h3 className="text-xl font-bold mb-4">Passenger & Travel Details</h3>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid grid-cols-2 gap-4">
          <input
            required
            placeholder="First Name"
            className="border p-2 rounded"
            onChange={(e) => setPassenger({...passenger, firstName: e.target.value.toUpperCase()})}
          />
          <input
            required
            placeholder="Last Name"
            className="border p-2 rounded"
            onChange={(e) => setPassenger({...passenger, lastName: e.target.value.toUpperCase()})}
          />
        </div>
        <input
          required
          placeholder="Passport Number"
          className="border p-2 rounded w-full"
          onChange={(e) => setPassenger({...passenger, passportNumber: e.target.value})}
        />
        <div className="flex flex-col">
          <label className="text-sm text-gray-500 mb-1">Confirm Travel Date (Embassy Check)</label>
          <input
            type="date"
            value={passenger.travelDate}
            className="border p-2 rounded w-full"
            onChange={(e) => setPassenger({...passenger, travelDate: e.target.value})}
          />
        </div>
        <button type="submit" className="w-full bg-green-600 text-white font-bold py-3 rounded hover:bg-green-700 transition">
          Generate Embassy Itinerary (PDF)
        </button>
      </form>
    </div>
  );
};

export default PassengerForm;