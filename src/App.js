import React, { useState } from 'react';
import FlightSearch from './FlightSearch';
import PassengerForm from './PassengerForm';
import { jsPDF } from 'jspdf'; 
import autoTable from 'jspdf-autotable';
import { 
  Plane, CheckCircle, ShieldCheck, Zap, Heart, 
  MapPin, Download, X, Copy, 
  Globe, Info, FileText, Lock, Home, Landmark, ChevronRight
} from 'lucide-react';
import './App.css';

// 1. Navigation Component (Unchanged)
const Navbar = ({ onSupportClick, onAboutClick, onHowClick }) => (
  <nav className="fixed top-0 left-0 right-0 bg-white/80 backdrop-blur-md z-[100] border-b border-gray-100">
    <div className="flex justify-between items-center py-5 px-10 max-w-7xl mx-auto w-full">
      <div className="flex items-center gap-2 cursor-pointer" onClick={() => window.scrollTo({top: 0, behavior: 'smooth'})}>
        <div className="bg-purple-600 p-2 rounded-xl shadow-lg shadow-purple-200 -rotate-3 transition-transform hover:rotate-0">
          <Plane className="text-white" size={24} />
        </div>
        <span className="text-2xl font-black tracking-tighter text-gray-900 uppercase">
          FLIGHT<span className="text-purple-600">DRAFT</span>
        </span>
      </div>
      
      <div className="hidden md:flex gap-8 font-bold text-gray-400 text-xs uppercase tracking-[0.2em] items-center">
        <button onClick={onAboutClick} className="hover:text-purple-600 transition">About Us</button>
        <button onClick={onHowClick} className="hover:text-purple-600 transition">How it works</button>
        <button onClick={onSupportClick} className="hover:text-purple-600 transition font-black">SUPPORT US</button>
      </div>
      
      <button className="bg-gray-900 text-white px-8 py-3 rounded-xl font-bold hover:bg-purple-600 transition-all shadow-md">Log In</button>
    </div>
  </nav>
);

// New Component: FlightResultsList (Matching your image layout)
const FlightResultsList = ({ results, onSelect, onModify, tripDetails }) => (
  <div className="p-4 md:p-8 space-y-6">
    <div className="flex justify-between items-center">
      <div>
        <h3 className="text-xl font-black text-gray-900 uppercase tracking-tight">Flight Results</h3>
        <p className="text-[10px] font-bold text-purple-600 uppercase tracking-widest mt-1">
          {tripDetails?.from.split('(')[1].replace(')', '')} → {tripDetails?.to.split('(')[1].replace(')', '')} • {tripDetails?.departureDate}
        </p>
      </div>
      <button onClick={onModify} className="bg-gray-50 text-gray-500 px-4 py-2 rounded-xl text-[10px] font-black uppercase hover:bg-purple-50 hover:text-purple-600 transition-all border border-gray-100">
        Modify Search
      </button>
    </div>

    <div className="space-y-4">
      {results.map((flight, idx) => (
        <div key={idx} className="bg-white border border-purple-50 rounded-[2rem] p-6 hover:shadow-xl hover:shadow-purple-50 transition-all group">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-4 w-full md:w-1/3">
              <div className="w-14 h-14 bg-gray-50 rounded-full flex items-center justify-center font-black text-purple-600 text-xl border border-purple-50 uppercase">
                {flight.airline?.charAt(0)}
              </div>
              <div>
                <p className="font-black text-gray-900 uppercase tracking-tight">{flight.airline}</p>
                <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest">{flight.flightNumber}</p>
              </div>
            </div>

            <div className="flex items-center justify-center gap-6 flex-1">
              <div className="text-center">
                <p className="text-xl font-black text-gray-900">{flight.departureTime}</p>
                <p className="text-[10px] font-bold text-purple-400 uppercase tracking-tighter">Dep</p>
              </div>
              <div className="flex-1 border-t-2 border-dashed border-purple-100 relative max-w-[80px]">
                <Plane size={14} className="text-purple-200 absolute -top-2 left-1/2 -translate-x-1/2 bg-white px-1" />
              </div>
              <div className="text-center">
                <p className="text-xl font-black text-gray-900">{flight.arrivalTime}</p>
                <p className="text-[10px] font-bold text-purple-400 uppercase tracking-tighter">Arr</p>
              </div>
            </div>

            <div className="w-full md:w-auto text-right">
              <p className="text-[10px] text-gray-300 line-through font-bold mb-1">$274.92</p>
              <button 
                onClick={() => onSelect(flight)}
                className="w-full md:w-auto bg-purple-600 text-white px-10 py-4 rounded-2xl font-black text-xs uppercase tracking-widest shadow-lg shadow-purple-100 group-hover:bg-purple-700 transition-all flex items-center justify-center gap-2"
              >
                Select <ChevronRight size={16} />
              </button>
            </div>
          </div>
        </div>
      ))}
    </div>
  </div>
);

// 2. AboutSection (Unchanged)
const AboutSection = () => (
  <section id="about-us" className="py-24 bg-white border-t border-gray-100 scroll-mt-20">
    <div className="max-w-5xl mx-auto px-6">
      <div className="text-center mb-12">
        <h2 className="text-4xl font-black text-gray-900 mb-4 uppercase">About FLIGHT DRAFT</h2>
        <p className="text-lg text-gray-500 font-medium">Your Trusted Partner for Visa Flight Reservations</p>
      </div>

      <div className="space-y-8 text-gray-600 leading-relaxed text-md text-center max-w-4xl mx-auto">
        <p>
          FLIGHT DRAFT is a reliable provider of verifiable flight reservations specifically designed for visa applications.
          We deliver genuine flight bookings with live, valid PNRs that meet the documentation requirements of embassies and consulates worldwide.
        </p>
        <p>
          Whether you’re applying for a Schengen, UK, US, Canadian, or any other visa, we simplify the process by offering real flight itineraries—without the cost of purchasing fully refundable tickets.
        </p>
      </div>

      <div className="mt-12 mb-12">
        <h3 className="text-2xl font-bold text-gray-900 mb-6 uppercase">Who We Are</h3>
        <div className="bg-[#f0f4ff] rounded-2xl p-8 border-l-4 border-purple-600">
          <p className="mb-4">
            FLIGHT DRAFT is operated by <span className="font-bold text-gray-800">FLYDRAFT Travel Management</span>, a fully incorporated and independent entity. With deep expertise in global travel systems and airline distribution, we serve individual travelers, visa consultants, and travel agents across the globe.
          </p>
          <p>All flight reservations are system-generated using airline or GDS platforms and can be directly verified by embassies.</p>
        </div>
      </div>

      <div className="bg-yellow-50 border-l-4 border-yellow-400 p-4 mb-16">
        <p className="text-sm text-gray-700">
          <span className="font-bold">Note:</span> FLIGHT DRAFT is not affiliated with any government agency. We operate independently as a travel support service.
        </p>
      </div>

      <div className="mb-12">
        <h3 className="text-2xl font-bold text-gray-900 mb-10 uppercase text-center md:text-left">Why Choose FLIGHT DRAFT?</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-10 text-left">
          <div className="flex gap-4">
            <CheckCircle className="text-green-500 shrink-0" size={24} />
            <div>
              <h4 className="font-bold text-gray-900 uppercase">Live, Verifiable PNRs</h4>
              <p className="text-sm text-gray-500">All reservations come with genuine PNRs that can be verified directly with airlines.</p>
            </div>
          </div>
          <div className="flex gap-4">
            <Zap className="text-blue-500 shrink-0" size={24} />
            <div>
              <h4 className="font-bold text-gray-900 uppercase">Fast Delivery</h4>
              <p className="text-sm text-gray-500">Usually delivered within minutes of submission.</p>
            </div>
          </div>
          <div className="flex gap-4">
            <Globe className="text-purple-500 shrink-0" size={24} />
            <div>
              <h4 className="font-bold text-gray-900 uppercase">500+ Airlines Worldwide</h4>
              <p className="text-sm text-gray-500">Access to major airlines and routes across the globe.</p>
            </div>
          </div>
          <div className="flex gap-4">
            <ShieldCheck className="text-orange-500 shrink-0" size={24} />
            <div>
              <h4 className="font-bold text-gray-900 uppercase">Embassy Requirements</h4>
              <p className="text-sm text-gray-500">Tailored specifically for visa and embassy documentation.</p>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-16 p-8 bg-[#fff9f0] border-l-4 border-orange-400 rounded-r-2xl">
        <h4 className="text-lg font-bold text-gray-900 mb-2 uppercase">Important Note</h4>
        <p className="text-sm text-gray-700 leading-relaxed">
          FLIGHT DRAFT provides documentation to prove travel intent as required for visa applications. This is <span className="font-bold text-gray-900 underline">not a substitute for a fully ticketed fare</span>. Our service is intended solely for visa support purposes.
        </p>
      </div>
    </div>
  </section>
);

function App() {
  const [flightResults, setFlightResults] = useState(null); // Step 2: Show flight list
  const [selectedFlight, setSelectedFlight] = useState(null); // Step 3: Show Passenger Form
  const [tripDetails, setTripDetails] = useState(null);
  const [isDownloaded, setIsDownloaded] = useState(false);
  const [showSupportModal, setShowSupportModal] = useState(false);
  const [activePolicy, setActivePolicy] = useState(null);

  const copyToClipboard = (text) => {
    navigator.clipboard.writeText(text);
    alert('Copied to clipboard!');
  };

  const scrollToSection = (id) => {
    const section = document.getElementById(id);
    if (section) window.scrollTo({ top: section.offsetTop - 100, behavior: 'smooth' });
  };

  const generatePDF = (passenger) => {
    if (!selectedFlight || !tripDetails) {
      alert("Please select a flight first.");
      return;
    }

    const doc = new jsPDF();
    const purple = [124, 58, 237];
    
    doc.setFontSize(22);
    doc.setTextColor(purple[0], purple[1], purple[2]);
    doc.text("FLIGHT ITINERARY", 14, 22);
    
    doc.setFontSize(9);
    doc.setTextColor(100);
    doc.text(`RESERVATION NUMBER (PNR): ${selectedFlight?.pnr || '623616548'}`, 14, 32);
    doc.text(`DATE OF ISSUE: ${new Date().toLocaleDateString()}`, 14, 37);

    autoTable(doc, {
      startY: 45,
      head: [['Passenger Name', 'Passport / Details', 'Status']],
      body: [[`${passenger.firstName} ${passenger.lastName}`, passenger.passportNumber, "OK / CONFIRMED"]],
      theme: 'grid',
      headStyles: { fillColor: purple }
    });

    autoTable(doc, {
      startY: doc.lastAutoTable.finalY + 10,
      head: [['Flight', 'Origin / Destination', 'Departure / Arrival']],
      body: [[
        `${selectedFlight?.airline || 'AirArabia'}\n${selectedFlight?.flightNumber || 'G9436'}`,
        `${tripDetails?.from || 'Origin'}\nto\n${tripDetails?.to || 'Destination'}`,
        `${tripDetails?.departureDate || 'Date'}\nDep: ${selectedFlight?.departureTime || '--:--'}\nArr: ${selectedFlight?.arrivalTime || '--:--'}`
      ]],
      theme: 'striped',
      headStyles: { fillColor: purple },
      styles: { cellPadding: 5 }
    });
    
    doc.save(`Itinerary_${passenger.lastName}.pdf`);
    setIsDownloaded(true);
  };

  return (
    <div className="min-h-screen bg-[#f8faff] pt-20">
      <Navbar 
        onAboutClick={() => scrollToSection('about-us')} 
        onHowClick={() => scrollToSection('how-it-works')}
        onSupportClick={() => setShowSupportModal(true)} 
      />
      
      <main className="max-w-7xl mx-auto px-6 py-12 lg:py-20 grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24 items-start">
        <div className="space-y-8 mt-10">
          <div className="inline-flex items-center gap-2 bg-purple-50 text-purple-600 px-4 py-2 rounded-full text-xs font-black uppercase tracking-widest border border-purple-100">
            <Zap size={14} fill="currentColor" /> 100% Free Service
          </div>
          <h1 className="text-5xl lg:text-7xl font-extrabold text-gray-900 leading-[1.05]">
            Instant, <span className="text-purple-600">Embassy-Standard</span> Flight Itineraries
          </h1>
          
          <div className="p-6 bg-white rounded-3xl border border-purple-100 shadow-sm flex flex-col md:flex-row items-center gap-6 mt-8">
            <div className="bg-yellow-100 p-4 rounded-2xl text-yellow-600"><Heart size={24} fill="currentColor" /></div>
            <div>
              <h4 className="text-gray-900 font-bold text-lg uppercase">Help us stay free!</h4>
              <p className="text-gray-500 text-sm">A small tip keeps our systems live.</p>
              <button onClick={() => setShowSupportModal(true)} className="mt-4 bg-purple-600 text-white px-6 py-2.5 rounded-xl text-xs font-black hover:bg-purple-700 transition-all uppercase tracking-widest">Support Flight Draft</button>
            </div>
          </div>
        </div>

        <div className="bg-white p-2 rounded-[3rem] shadow-2xl border border-gray-100 h-fit self-start sticky top-32">
          {/* MULTI-STEP LOGIC */}
          {!flightResults ? (
             <div className="p-4 md:p-8">
               {/* IMPORTANT: You must update FlightSearch to pass an ARRAY of flights 
                  as the first argument to this callback 
               */}
               <FlightSearch onFlightSelect={(results, details) => { 
                 // If FlightSearch still returns 1 flight, wrap it in an array for testing
                 const resultsArray = Array.isArray(results) ? results : [results];
                 setFlightResults(resultsArray); 
                 setTripDetails(details); 
                 setIsDownloaded(false); 
               }} />
             </div>
          ) : !selectedFlight ? (
            <FlightResultsList 
              results={flightResults} 
              tripDetails={tripDetails}
              onSelect={(f) => setSelectedFlight(f)}
              onModify={() => setFlightResults(null)}
            />
          ) : isDownloaded ? (
            <div className="p-10 text-center space-y-6">
              <CheckCircle size={60} className="text-green-500 mx-auto" />
              <h2 className="text-2xl font-black text-gray-900 uppercase">Itinerary Ready!</h2>
              <button onClick={() => {
                setSelectedFlight(null); 
                setFlightResults(null); 
                setIsDownloaded(false);
              }} className="w-full bg-purple-600 text-white py-4 rounded-2xl font-black shadow-lg uppercase tracking-widest">
                Generate Another
              </button>
            </div>
          ) : (
            <div className="p-8">
              <PassengerForm key={selectedFlight.flightNumber || 'form'} flight={selectedFlight} onGeneratePDF={generatePDF} />
            </div>
          )}
        </div>
      </main>

      <section id="how-it-works" className="py-24 bg-white border-t border-gray-50 scroll-mt-20 text-center">
        <h2 className="text-4xl font-black text-gray-900 mb-16 uppercase">How It Works</h2>
        <div className="max-w-7xl mx-auto px-10 grid grid-cols-1 md:grid-cols-3 gap-12">
          {[{ icon: <MapPin size={32} />, title: "ROUTE AND DATES", desc: "Choose your travel route and dates." },
            { icon: <Plane size={32} />, title: "SELECT FLIGHT", desc: "We fetch real-time flight data." },
            { icon: <FileText size={32} />, title: "FREE DOWNLOAD", desc: "Receive your PDF instantly." }
          ].map((step, i) => (
            <div key={i} className="space-y-4">
              <div className="w-20 h-20 bg-purple-50 text-purple-600 rounded-full flex items-center justify-center mx-auto">{step.icon}</div>
              <h3 className="text-xl font-black uppercase">{step.title}</h3>
              <p className="text-gray-500 text-sm font-medium">{step.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <AboutSection />

      <footer className="max-w-7xl mx-auto py-12 px-10 border-t border-gray-100 flex flex-col md:flex-row justify-between items-center text-gray-400 text-xs font-bold uppercase tracking-widest">
        <p>© 2026 FLIGHT DRAFT SYSTEMS. ALL RIGHTS RESERVED.</p>
        <div className="flex gap-8 mt-4 md:mt-0">
          <button onClick={() => setActivePolicy('privacy')} className="hover:text-purple-600 transition">Privacy Policy</button>
          <button onClick={() => setActivePolicy('terms')} className="hover:text-purple-600 transition">Terms of Service</button>
        </div>
      </footer>

      {showSupportModal && (
        <div className="fixed inset-0 z-[200] flex items-center justify-center p-6 bg-black/60 backdrop-blur-sm">
          <div className="bg-white rounded-[2.5rem] p-8 max-w-lg w-full shadow-2xl relative">
            <button onClick={() => setShowSupportModal(false)} className="absolute top-6 right-6 text-gray-400 hover:text-gray-600 transition"><X size={24} /></button>
            <div className="text-center mb-8"><h3 className="text-2xl font-black text-gray-900 uppercase tracking-tighter">Support Us</h3></div>
            <div className="space-y-4">
              <div onClick={() => copyToClipboard('payments@flightdraft.com')} className="bg-blue-50 p-4 rounded-2xl border border-blue-100 flex justify-between items-center cursor-pointer group transition hover:scale-[1.02]">
                <div><p className="text-[10px] font-black text-blue-400 uppercase tracking-widest mb-1">PayPal</p><p className="font-bold text-gray-800">payments@flightdraft.com</p></div>
                <Copy size={18} className="text-blue-300 group-hover:text-blue-500" />
              </div>
              <div onClick={() => copyToClipboard('1234-5678-9012')} className="bg-purple-50 p-4 rounded-2xl border border-purple-100 flex justify-between items-center cursor-pointer group transition hover:scale-[1.02]">
                <div><p className="text-[10px] font-black text-purple-400 uppercase tracking-widest mb-1">Bank Detail 1 (USD)</p><p className="font-bold text-gray-800">1234-5678-9012</p></div>
                <Landmark size={18} className="text-purple-300 group-hover:text-purple-500" />
              </div>
              <div onClick={() => copyToClipboard('IBAN9988776655')} className="bg-gray-50 p-4 rounded-2xl border border-gray-100 flex justify-between items-center cursor-pointer group transition hover:scale-[1.02]">
                <div><p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1">Bank Detail 2 (EUR)</p><p className="font-bold text-gray-800">IBAN9988776655</p></div>
                <Landmark size={18} className="text-gray-300 group-hover:text-gray-500" />
              </div>
            </div>
            <button onClick={() => setShowSupportModal(false)} className="w-full mt-6 py-4 bg-gray-900 text-white rounded-2xl font-black uppercase tracking-widest shadow-lg hover:bg-black transition">Close</button>
          </div>
        </div>
      )}

      {activePolicy && (
        <div className="fixed inset-0 z-[300] bg-white overflow-y-auto">
          <div className="max-w-4xl mx-auto px-10 py-20 relative text-center">
            <div className="fixed top-10 right-10 flex gap-4">
              <button onClick={() => setActivePolicy(null)} className="flex items-center gap-2 px-6 py-3 bg-purple-600 text-white rounded-full font-bold text-sm shadow-lg hover:bg-purple-700 transition-all uppercase tracking-widest"><Home size={18} /> BACK HOME</button>
            </div>
            <div className="flex items-center justify-center gap-4 mb-10">
              <div className="p-4 bg-purple-100 text-purple-600 rounded-3xl">{activePolicy === 'privacy' ? <Lock size={40}/> : <FileText size={40}/>}</div>
              <h2 className="text-4xl font-black text-gray-900 uppercase tracking-tighter">{activePolicy === 'privacy' ? 'Privacy Policy' : 'Terms of Service'}</h2>
            </div>
            <div className="prose prose-purple max-w-none text-gray-600 leading-relaxed space-y-8 text-lg font-medium">
              {activePolicy === 'privacy' ? (
                <p>We respect your privacy. Data is used only for PDF generation and is not stored permanently on our servers.</p>
              ) : (
                <p>Itineraries are flight holds for visa support and are not valid for actual air travel.</p>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;