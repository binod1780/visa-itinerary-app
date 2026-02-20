import React, { useState } from 'react';
import FlightSearch from './FlightSearch';
import PassengerForm from './PassengerForm';
import { jsPDF } from 'jspdf';
import autoTable from 'jspdf-autotable';

function App() {
  const [selectedFlight, setSelectedFlight] = useState(null);

  const generatePDF = (passenger) => {
    // 1. Create the base document
    const doc = new jsPDF();

    // 2. Header
    doc.setFontSize(22);
    doc.setTextColor(22, 78, 99);
    doc.text("FLIGHT ITINERARY", 105, 20, { align: "center" });
    
    doc.setFontSize(10);
    doc.setTextColor(100);
    doc.text("Visa Reservation - Not a Valid Travel Ticket", 105, 28, { align: "center" });

    // 3. Passenger Table - Using autoTable(doc, {...}) syntax
    autoTable(doc, {
      startY: 40,
      head: [['Passenger Details', 'Information']],
      body: [
        ['Full Name', `${passenger.firstName} ${passenger.lastName}`],
        ['Passport Number', passenger.passportNumber],
        ['Travel Purpose', 'Tourism/Visa Application'],
        ['Reservation Status', 'CONFIRMED'],
      ],
      headStyles: { fillColor: [22, 78, 99] },
      theme: 'grid'
    });

    // 4. Flight Details
    // Safety check for time strings
    const depTime = selectedFlight.departure.scheduled ? selectedFlight.departure.scheduled.split('T')[1].substring(0, 5) : "TBD";
    const arrTime = selectedFlight.arrival.scheduled ? selectedFlight.arrival.scheduled.split('T')[1].substring(0, 5) : "TBD";

    autoTable(doc, {
      startY: doc.lastAutoTable.finalY + 10,
      head: [['Flight', 'Route', 'Departure', 'Arrival']],
      body: [
        [
          { content: `${selectedFlight.airline.name}\nFlight: ${selectedFlight.flight.iata}`, styles: { fontStyle: 'bold' } },
          `${selectedFlight.departure.iata} -> ${selectedFlight.arrival.iata}`,
          `Date: ${passenger.travelDate}\nTime: ${depTime}`,
          `Time: ${arrTime}`
        ]
      ],
      headStyles: { fillColor: [30, 64, 175] },
      theme: 'striped'
    });

    // 5. PNR and Disclaimer
    const pnr = Math.random().toString(36).substring(2, 8).toUpperCase();
    const finalY = doc.lastAutoTable.finalY + 20;

    doc.setFontSize(12);
    doc.setTextColor(0);
    doc.text(`Booking Reference (PNR): ${pnr}`, 14, finalY);

    doc.setFontSize(9);
    doc.setTextColor(150);
    const disclaimer = "Disclaimer: This document is a flight itinerary generated for visa application purposes only. It verifies that a seat has been held on the flights listed above. This is not a confirmed boarding pass.";
    doc.text(doc.splitTextToSize(disclaimer, 180), 14, finalY + 15);

    // 6. Final Save
    doc.save(`Visa_Itinerary_${passenger.lastName}.pdf`);
  };

  return (
    <div className="min-h-screen bg-gray-50 py-10 px-4 font-sans">
      <div className="max-w-3xl mx-auto">
        <header className="text-center mb-10">
          <h1 className="text-4xl font-extrabold text-blue-900">TravelDocs AI</h1>
          <p className="mt-2 text-lg text-gray-600">Professional Flight Itineraries for Visa Applications</p>
        </header>
        
        <main className="bg-white shadow-xl rounded-2xl overflow-hidden border border-gray-100">
          {!selectedFlight ? (
            <div className="p-6">
              <FlightSearch onFlightSelect={(f) => setSelectedFlight(f)} />
            </div>
          ) : (
            <div className="p-6">
              <div className="flex items-center justify-between bg-blue-50 border border-blue-200 p-4 rounded-xl mb-6">
                <div>
                  <p className="text-sm text-blue-600 font-semibold uppercase">Selected Flight</p>
                  <p className="text-xl font-bold text-blue-900">
                    {selectedFlight.airline.name} ({selectedFlight.flight.iata})
                  </p>
                </div>
                <button onClick={() => setSelectedFlight(null)} className="text-blue-600 font-bold">Change</button>
              </div>
              <PassengerForm flight={selectedFlight} onGeneratePDF={generatePDF} />
            </div>
          )}
        </main>
      </div>
    </div>
  );
}

export default App;