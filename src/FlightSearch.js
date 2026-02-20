import React, { useState } from 'react';
import axios from 'axios';

const FlightSearch = ({ onFlightSelect }) => {
  const [flights, setFlights] = useState([]);
  const [query, setQuery] = useState({ dep: '', arr: '' });

  const searchFlights = async () => {
    const API_KEY = 'f0e1dec8c4e3a33367e30473c37dbeda';
    const url = `http://api.aviationstack.com/v1/flights?access_key=${API_KEY}&dep_iata=${query.dep}&arr_iata=${query.arr}`;
    
    try {
      const response = await axios.get(url);
      setFlights(response.data.data); // This returns real flights happening today/tomorrow
    } catch (error) {
      console.error("Error fetching flights", error);
    }
  };

  return (
    <div className="p-6 bg-white rounded-lg shadow-md">
      <h2 className="text-xl font-bold mb-4">Find Real Flight Details</h2>
      <div className="flex gap-4 mb-4">
        <input 
          placeholder="From (e.g. LHR)" 
          className="border p-2 rounded"
          onChange={(e) => setQuery({...query, dep: e.target.value.toUpperCase()})}
        />
        <input 
          placeholder="To (e.g. JFK)" 
          className="border p-2 rounded"
          onChange={(e) => setQuery({...query, arr: e.target.value.toUpperCase()})}
        />
        <button onClick={searchFlights} className="bg-blue-600 text-white px-4 py-2 rounded">Search</button>
      </div>

      <ul className="space-y-2">
        {flights.map((f, i) => (
          <li key={i} className="border p-3 flex justify-between items-center hover:bg-gray-50 cursor-pointer" onClick={() => onFlightSelect(f)}>
            <div>
              <span className="font-bold">{f.airline.name}</span> - {f.flight.iata}
            </div>
            <div className="text-sm text-gray-500">
              Dep: {f.departure.scheduled.split('T')[0]}
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default FlightSearch;