import React, { useState } from 'react';

const PassengerForm = ({ flight, onGeneratePDF }) => {
  // Helper to get today's date in YYYY-MM-DD format for the 'min' attribute
  const getTodayDate = () => {
    return new Date().toISOString().split('T')[0];
  };

  // FIX: Safe extraction of the flight date with multiple fallbacks
  const getInitialDate = () => {
    // Check for new flight object structure or the old aviationstack structure
    if (flight?.date) return flight.date;
    if (flight?.departure?.scheduled) {
      return flight.departure.scheduled.split('T')[0];
    }
    return getTodayDate(); // Final fallback to today's date to prevent "scheduled" error
  };

  const [passenger, setPassenger] = useState({
    firstName: '',
    lastName: '',
    passportNumber: '',
    travelDate: getInitialDate()
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    onGeneratePDF(passenger);
  };

  return (
    <div className="bg-white p-6 rounded-[2rem] shadow-sm border border-purple-100">
      <div className="flex items-center gap-3 mb-6">
        <div className="bg-purple-100 p-2 rounded-lg text-purple-600">
          <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
        </div>
        <h3 className="text-xl font-black text-gray-900 uppercase tracking-tight">Passenger Details</h3>
      </div>

      <form onSubmit={handleSubmit} className="space-y-5">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-1">
            <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">First Name</label>
            <input
              required
              placeholder="e.g. JOHN"
              className="w-full bg-gray-50 border border-gray-100 p-4 rounded-2xl focus:ring-2 focus:ring-purple-500 outline-none transition-all uppercase font-bold text-gray-700 placeholder:text-gray-300"
              onChange={(e) => setPassenger({...passenger, firstName: e.target.value.toUpperCase()})}
            />
          </div>
          <div className="space-y-1">
            <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">Last Name</label>
            <input
              required
              placeholder="e.g. DOE"
              className="w-full bg-gray-50 border border-gray-100 p-4 rounded-2xl focus:ring-2 focus:ring-purple-500 outline-none transition-all uppercase font-bold text-gray-700 placeholder:text-gray-300"
              onChange={(e) => setPassenger({...passenger, lastName: e.target.value.toUpperCase()})}
            />
          </div>
        </div>

        <div className="space-y-1">
          <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">Passport Number</label>
          <input
            required
            placeholder="ENTER PASSPORT NO."
            className="w-full bg-gray-50 border border-gray-100 p-4 rounded-2xl focus:ring-2 focus:ring-purple-500 outline-none transition-all font-bold text-gray-700 placeholder:text-gray-300"
            onChange={(e) => setPassenger({...passenger, passportNumber: e.target.value.toUpperCase()})}
          />
        </div>

        <div className="space-y-1">
          <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">Confirmed Travel Date</label>
          <input
            type="date"
            value={passenger.travelDate}
            min={getTodayDate()} 
            className="w-full bg-gray-50 border border-gray-100 p-4 rounded-2xl focus:ring-2 focus:ring-purple-500 outline-none transition-all font-bold text-gray-700"
            onChange={(e) => setPassenger({...passenger, travelDate: e.target.value})}
          />
        </div>

        <div className="pt-4">
          <button 
            type="submit" 
            className="w-full bg-purple-600 text-white font-black py-5 rounded-2xl hover:bg-purple-700 transition-all shadow-lg shadow-purple-100 uppercase tracking-widest text-sm"
          >
            Generate Free PDF Itinerary
          </button>
          <p className="text-center text-[10px] text-gray-400 mt-4 font-bold uppercase tracking-widest">
            Verified by Flight Draft Systems
          </p>
        </div>
      </form>
    </div>
  );
};

export default PassengerForm;