import React, { useState } from 'react';
import { PlaneTakeoff, PlaneLanding, Calendar, Loader2, X } from 'lucide-react';

const AIRPORTS = [
  { code: "KTM", name: "Tribhuvan International Airport", city: "Kathmandu", country: "Nepal", countryCode: "NP" },
  { code: "FRA", name: "Frankfurt am Main Airport", city: "Frankfurt", country: "Germany", countryCode: "DE" },
  { code: "MUC", name: "Munich International Airport", city: "Munich", country: "Germany", countryCode: "DE" },
  { code: "BER", name: "Berlin Brandenburg Airport", city: "Berlin", country: "Germany", countryCode: "DE" },
  { code: "DUS", name: "Düsseldorf Airport", city: "Düsseldorf", country: "Germany", countryCode: "DE" },
  { code: "HAM", name: "Hamburg Airport", city: "Hamburg", country: "Germany", countryCode: "DE" },
  { code: "STR", name: "Stuttgart Airport", city: "Stuttgart", country: "Germany", countryCode: "DE" },
  { code: "CGN", name: "Cologne Bonn Airport", city: "Cologne", country: "Germany", countryCode: "DE" },
  { code: "LHR", name: "London Heathrow Airport", city: "London", country: "United Kingdom", countryCode: "GB" },
  { code: "DXB", name: "Dubai International Airport", city: "Dubai", country: "United Arab Emirates", countryCode: "AE" },
  { code: "JFK", name: "John F. Kennedy Intl Airport", city: "New York", country: "United States", countryCode: "US" },
  { code: "DEL", name: "Indira Gandhi International", city: "Delhi", country: "India", countryCode: "IN" },
  { code: "SIN", name: "Singapore Changi Airport", city: "Singapore", country: "Singapore", countryCode: "SG" },
  { code: "SYD", name: "Kingsford Smith Airport", city: "Sydney", country: "Australia", countryCode: "AU" }
];

const FlightSearch = ({ onFlightSelect }) => {
  const [tripType, setTripType] = useState('one-way');
  const [from, setFrom] = useState('');
  const [to, setTo] = useState('');
  const [departureDate, setDepartureDate] = useState('');
  const [returnDate, setReturnDate] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [showFromSuggestions, setShowFromSuggestions] = useState(false);
  const [showToSuggestions, setShowToSuggestions] = useState(false);

  const today = new Date().toISOString().split('T')[0];
  const getFlagUrl = (code) => `https://flagcdn.com/w40/${code.toLowerCase()}.png`;

  const filterAirports = (query) => {
    if (!query) return [];
    return AIRPORTS.filter(a => 
      a.city.toLowerCase().includes(query.toLowerCase()) || 
      a.code.toLowerCase().includes(query.toLowerCase()) ||
      a.name.toLowerCase().includes(query.toLowerCase())
    ).slice(0, 6);
  };

  const handleSearch = async () => {
    if (!from || !to || !departureDate) return alert("Please fill in all required fields");
    const originIATA = from.match(/\(([^)]+)\)/)?.[1];
    const destIATA = to.match(/\(([^)]+)\)/)?.[1];
    if (!originIATA || !destIATA) return alert("Please select airports from the dropdown list");

    setIsLoading(true);

    try {
      const API_KEY = 'f0e1dec8c4e3a33367e30473c37dbeda'; 
      const response = await fetch(
        `http://api.aviationstack.com/v1/flights?access_key=${API_KEY}&dep_iata=${originIATA}&arr_iata=${destIATA}&limit=5`
      );
      const data = await response.json();

      if (data?.data && data.data.length > 0) {
        const results = data.data.map(f => ({
          airline: f.airline?.name || "Global Carrier",
          flightNumber: f.flight?.iata || "N/A",
          departureTime: f.departure?.scheduled ? new Date(f.departure.scheduled).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'}) : "09:00 AM",
          arrivalTime: f.arrival?.scheduled ? new Date(f.arrival.scheduled).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'}) : "12:00 PM",
          pnr: Math.random().toString(36).substring(2, 8).toUpperCase(),
          date: departureDate
        }));
        onFlightSelect(results, { from, to, departureDate, returnDate, tripType });
      } else {
        throw new Error("No flights");
      }
    } catch (error) {
      const fallbacks = [
        { airline: "Emirates", flightNumber: "EK501", departureTime: "09:20", arrivalTime: "12:45", pnr: "EK9922", date: departureDate },
        { airline: "Qatar Airways", flightNumber: "QR664", departureTime: "17:40", arrivalTime: "03:50", pnr: "QR8811", date: departureDate }
      ];
      onFlightSelect(fallbacks, { from, to, departureDate, returnDate, tripType });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="bg-white p-6 rounded-3xl shadow-xl space-y-5 border border-gray-100">
      <h2 className="text-xl font-bold text-gray-800 mb-2">Choose Your Route</h2>
      
      <div className="flex gap-4 items-center">
        {['one-way', 'round-trip'].map((type) => (
          <label key={type} className="flex items-center gap-2 cursor-pointer group">
            <input type="radio" className="w-4 h-4 accent-purple-600" checked={tripType === type} onChange={() => setTripType(type)} />
            <span className={`text-sm font-bold uppercase tracking-tight ${tripType === type ? 'text-purple-600' : 'text-gray-400'}`}>
              {type.replace('-', ' ')}
            </span>
          </label>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* FROM FIELD */}
        <div className="relative">
          <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1 mb-2 block">From</label>
          <div className="flex items-center gap-3 bg-gray-50 p-4 rounded-2xl border border-gray-100 focus-within:border-purple-300 transition-all">
            <PlaneTakeoff size={18} className="text-purple-600" />
            <input 
              type="text" 
              placeholder="Search airport or city" 
              className="bg-transparent w-full outline-none font-bold text-sm text-gray-700"
              value={from}
              onChange={(e) => { setFrom(e.target.value); setShowFromSuggestions(true); }}
              onFocus={() => setShowFromSuggestions(true)}
            />
            {from && <X size={14} className="text-gray-300 cursor-pointer" onClick={() => setFrom('')} />}
          </div>
          {showFromSuggestions && from.length > 0 && (
            <div className="absolute z-[110] w-full mt-2 bg-white border border-gray-100 shadow-2xl rounded-2xl overflow-hidden max-h-60 overflow-y-auto">
              {filterAirports(from).map(airport => (
                <div 
                  key={airport.code} 
                  onClick={() => { setFrom(`${airport.city} (${airport.code})`); setShowFromSuggestions(false); }}
                  className="flex items-center gap-4 p-4 hover:bg-purple-50 cursor-pointer border-b border-gray-50 last:border-0"
                >
                  <img src={getFlagUrl(airport.countryCode)} className="w-5 h-auto rounded-sm shadow-sm" alt="flag" />
                  <div className="flex flex-col">
                    <span className="text-sm font-bold text-gray-800">{airport.city}, {airport.country}</span>
                    <span className="text-[10px] text-gray-400 font-medium italic">({airport.code}) {airport.name}</span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* TO FIELD */}
        <div className="relative">
          <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1 mb-2 block">To</label>
          <div className="flex items-center gap-3 bg-gray-50 p-4 rounded-2xl border border-gray-100 focus-within:border-purple-300 transition-all">
            <PlaneLanding size={18} className="text-purple-600" />
            <input 
              type="text" 
              placeholder="Search airport or city" 
              className="bg-transparent w-full outline-none font-bold text-sm text-gray-700"
              value={to}
              onChange={(e) => { setTo(e.target.value); setShowToSuggestions(true); }}
              onFocus={() => setShowToSuggestions(true)}
            />
            {to && <X size={14} className="text-gray-300 cursor-pointer" onClick={() => setTo('')} />}
          </div>
          {showToSuggestions && to.length > 0 && (
            <div className="absolute z-[110] w-full mt-2 bg-white border border-gray-100 shadow-2xl rounded-2xl overflow-hidden max-h-60 overflow-y-auto">
              {filterAirports(to).map(airport => (
                <div 
                  key={airport.code} 
                  onClick={() => { setTo(`${airport.city} (${airport.code})`); setShowToSuggestions(false); }}
                  className="flex items-center gap-4 p-4 hover:bg-purple-50 cursor-pointer border-b border-gray-50 last:border-0"
                >
                  <img src={getFlagUrl(airport.countryCode)} className="w-5 h-auto rounded-sm shadow-sm" alt="flag" />
                  <div className="flex flex-col">
                    <span className="text-sm font-bold text-gray-800">{airport.city}, {airport.country}</span>
                    <span className="text-[10px] text-gray-400 font-medium italic">({airport.code}) {airport.name}</span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* DATES */}
      <div className={`grid gap-4 ${tripType === 'round-trip' ? 'grid-cols-2' : 'grid-cols-1'}`}>
        <div>
          <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1 mb-2 block">Departure Date</label>
          <div className="flex items-center gap-3 bg-gray-50 p-4 rounded-2xl border border-gray-100">
            <Calendar size={18} className="text-purple-600" />
            <input 
              type="date" 
              className="bg-transparent w-full outline-none font-bold text-sm text-gray-700"
              min={today}
              onChange={(e) => setDepartureDate(e.target.value)}
            />
          </div>
        </div>
        {tripType === 'round-trip' && (
          <div>
            <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1 mb-2 block">Return Date</label>
            <div className="flex items-center gap-3 bg-gray-50 p-4 rounded-2xl border border-gray-100">
              <Calendar size={18} className="text-purple-600" />
              <input 
                type="date" 
                className="bg-transparent w-full outline-none font-bold text-sm text-gray-700"
                min={departureDate || today}
                onChange={(e) => setReturnDate(e.target.value)}
              />
            </div>
          </div>
        )}
      </div>

      <button 
        onClick={handleSearch} 
        disabled={isLoading} 
        className="w-full bg-purple-600 text-white py-4 rounded-2xl font-black uppercase tracking-widest shadow-lg hover:bg-purple-700 transition-all flex items-center justify-center gap-3"
      >
        {isLoading ? <Loader2 className="animate-spin" /> : "Search Flights"}
      </button>
    </div>
  );
};

export default FlightSearch;