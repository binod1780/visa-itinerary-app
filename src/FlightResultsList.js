import React from 'react';
import { Plane, ChevronRight } from 'lucide-react';

const FlightResultsList = ({ results, onSelect, onModify }) => {
  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center mb-6">
        <h3 className="text-xl font-black text-gray-900 uppercase">Flight Results</h3>
        <button onClick={onModify} className="text-xs font-bold text-purple-600 hover:underline">Modify Search</button>
      </div>

      {results.map((flight, index) => (
        <div key={index} className="bg-white border border-purple-100 rounded-3xl p-6 hover:shadow-md transition-all">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            {/* Airline Info */}
            <div className="flex items-center gap-4 w-full md:w-1/4">
              <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center font-bold text-gray-400">
                {flight.airline?.charAt(0)}
              </div>
              <div>
                <p className="font-black text-gray-900 uppercase leading-none">{flight.airline}</p>
                <p className="text-[10px] text-gray-400 font-bold mt-1 uppercase tracking-tighter">Outbound Flight</p>
              </div>
            </div>

            {/* Times & Route */}
            <div className="flex items-center justify-center gap-8 flex-1">
              <div className="text-center">
                <p className="text-xl font-black text-gray-900">{flight.departureTime}</p>
                <p className="text-[10px] font-bold text-purple-600 uppercase">Departure</p>
              </div>
              
              <div className="flex-1 border-t-2 border-dashed border-purple-100 relative max-w-[100px]">
                <Plane size={14} className="text-purple-300 absolute -top-2 left-1/2 -translate-x-1/2 bg-white px-1" />
              </div>

              <div className="text-center">
                <p className="text-xl font-black text-gray-900">{flight.arrivalTime}</p>
                <p className="text-[10px] font-bold text-purple-600 uppercase">Arrival</p>
              </div>
            </div>

            {/* Select Button */}
            <div className="w-full md:w-auto">
              <button 
                onClick={() => onSelect(flight)}
                className="w-full bg-purple-600 text-white px-8 py-3 rounded-2xl font-black text-xs uppercase tracking-widest flex items-center justify-center gap-2 hover:bg-purple-700 transition-all shadow-lg shadow-purple-100"
              >
                Select <ChevronRight size={14} />
              </button>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default FlightResultsList;