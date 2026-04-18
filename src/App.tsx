import { useState, useEffect, useCallback } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Header from './components/Header';
import Navigation from './components/Navigation';
import AlertBanner from './components/AlertBanner';
import StatsDashboard from './components/StatsDashboard';
import SearchFilters from './components/SearchFilters';
import HospitalCard from './components/HospitalCard';
import MapSection from './components/MapSection';
import BookingModal from './components/BookingModal';
import EmergencyView from './components/EmergencyView';
import HospitalPortal from './components/HospitalPortal';
import AIChatbot from './components/AIChatbot';
import MouseEffect from './components/MouseEffect';
import OffersSection from './components/OffersSection';
import DoctorsSection from './components/DoctorsSection';
import ReviewsSection from './components/ReviewsSection';
import { HospitalWithBeds, supabase, hasSupabaseCredentials } from './lib/supabase';
import { INDIA_HOSPITALS } from './data/mockHospitals';
import HeartbeatWave from './components/HeartbeatWave';

function App() {
  const [hospitals, setHospitals] = useState<HospitalWithBeds[]>([]);
  const [filteredHospitals, setFilteredHospitals] = useState<HospitalWithBeds[]>([]);
  const [selectedBedType, setSelectedBedType] = useState('All Beds');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedHospital, setSelectedHospital] = useState<HospitalWithBeds | null>(null);
  const [loading, setLoading] = useState(true);
  const [criticalAlert, setCriticalAlert] = useState<string | null>(null);
  const [chatbotRecommendedBeds, setChatbotRecommendedBeds] = useState<string[] | null>(null);

  useEffect(() => {
    fetchHospitals();

    if (!supabase) {
      console.warn('Supabase credentials are not configured, running in local mock mode.');
      return;
    }

    // Subscribe to real-time bed availability updates from Supabase
    const channel = supabase
      .channel('schema-db-changes')
      .on(
        'postgres_changes',
        { event: 'UPDATE', schema: 'public', table: 'bed_availability' },
        (payload) => {
          console.log('Realtime Bed Update Received:', payload);
          setHospitals((prev) =>
            prev.map((hospital) => {
              if (hospital.id === payload.new.hospital_id) {
                return {
                  ...hospital,
                  bed_availability: hospital.bed_availability.map((bed) =>
                    bed.id === payload.new.id ? { ...bed, ...payload.new } : bed
                  ),
                };
              }
              return hospital;
            })
          );
        }
      )
      .subscribe();

    return () => {
      supabase?.removeChannel(channel);
    };
  }, []);

  const filterHospitals = useCallback(() => {
    let filtered = [...hospitals];

    // Apply chatbot recommendation filter first (if active)
    if (chatbotRecommendedBeds && chatbotRecommendedBeds.length > 0) {
      filtered = filtered.filter((hospital) =>
        hospital.bed_availability.some(
          (bed) => chatbotRecommendedBeds.includes(bed.bed_type) && bed.available_beds > 0
        )
      );
    } else if (selectedBedType !== 'All Beds') {
      // Apply manual bed type filter if no chatbot recommendation
      filtered = filtered.filter((hospital) =>
        hospital.bed_availability.some(
          (bed) => bed.bed_type === selectedBedType && bed.available_beds > 0
        )
      );
    }

    if (searchQuery) {
      filtered = filtered.filter(
        (hospital) =>
          hospital.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          hospital.location.toLowerCase().includes(searchQuery.toLowerCase()) ||
          hospital.region.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    setFilteredHospitals(filtered);
  }, [hospitals, selectedBedType, searchQuery, chatbotRecommendedBeds]);

  const checkCriticalAlerts = useCallback(() => {
    const criticalHospital = hospitals.find((hospital) =>
      hospital.bed_availability.some(
        (bed) => bed.bed_type === 'ICU' && bed.available_beds <= 2 && bed.available_beds > 0
      )
    );

    if (criticalHospital) {
      const icuBed = criticalHospital.bed_availability.find((bed) => bed.bed_type === 'ICU');
      setCriticalAlert(
        `${criticalHospital.name} ICU almost full - only ${icuBed?.available_beds} beds left. Book now.`
      );
    }
  }, [hospitals]);

  useEffect(() => {
    filterHospitals();
  }, [filterHospitals]);

  useEffect(() => {
    checkCriticalAlerts();
  }, [checkCriticalAlerts]);

  const fetchHospitals = async () => {
    if (!supabase || !hasSupabaseCredentials) {
      setHospitals(INDIA_HOSPITALS);
      setLoading(false);
      return;
    }

    try {
      const { data, error } = await supabase
        .from('hospitals')
        .select(`
          *,
          bed_availability (*)
        `);
      
      if (error) throw error;
      
      if (data && data.length > 0) {
        setHospitals(data as HospitalWithBeds[]);
      } else {
        // Fallback to mock data if database is empty 
        setHospitals(INDIA_HOSPITALS);
      }
    } catch (error: unknown) {
      console.error('Error fetching hospitals:', error);
      setHospitals(INDIA_HOSPITALS);
    } finally {
      setLoading(false);
    }
  };

  // Removed simulateRealTimeUpdate dummy logic since we now use real WebSockets

  const handleUpdateBed = async (hospitalId: string, bedType: string, newAvailable: number) => {
    // 1. Instantly update the UI so it feels extremely fast
    let targetBedId: string | undefined;
    
    setHospitals(prev => prev.map(hospital => {
      if (hospital.id === hospitalId) {
        return {
          ...hospital,
          bed_availability: hospital.bed_availability.map(bed => {
            if (bed.bed_type === bedType) {
              targetBedId = bed.id;
              const status = newAvailable <= 2 ? 'CRITICAL' : (newAvailable <= 5 ? 'MODERATE' : 'AVAILABLE');
              return {
                ...bed,
                available_beds: newAvailable,
                status: status as 'AVAILABLE' | 'MODERATE' | 'CRITICAL',
                last_updated: new Date().toISOString()
              };
            }
            return bed;
          })
        };
      }
      return hospital;
    }));

    // 2. Perform the actual Supabase database row update
    if (targetBedId && supabase) {
      try {
        const status = newAvailable <= 2 ? 'CRITICAL' : (newAvailable <= 5 ? 'MODERATE' : 'AVAILABLE');
        await supabase
          .from('bed_availability')
          .update({ 
            available_beds: newAvailable, 
            status: status,
            last_updated: new Date().toISOString()
          })
          .eq('id', targetBedId);
      } catch (error) {
        console.error('Error pushing update to Supabase', error);
      }
    } else if (!supabase) {
      console.warn('No Supabase client available; bed update applied only locally.');
    }
  };



  const calculateStats = () => {
    const icuBeds = hospitals.reduce(
      (sum, h) => sum + (h.bed_availability.find((b) => b.bed_type === 'ICU')?.available_beds || 0),
      0
    );
    const ventilators = hospitals.reduce(
      (sum, h) => sum + (h.bed_availability.find((b) => b.bed_type === 'Ventilator')?.available_beds || 0),
      0
    );
    const oxygenBeds = hospitals.reduce(
      (sum, h) => sum + (h.bed_availability.find((b) => b.bed_type === 'Oxygen')?.available_beds || 0),
      0
    );
    const hospitalsOnline = hospitals.filter((h) => h.is_online).length;

    return { icuBeds, ventilators, oxygenBeds, hospitalsOnline };
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-950 flex items-center justify-center relative">
        <HeartbeatWave />
        <div className="text-center relative z-10 p-8 bg-slate-900/40 backdrop-blur-md rounded-2xl border border-slate-800/50">
          <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-blue-500 mx-auto mb-4"></div>
          <p className="text-slate-300 font-medium">Loading hospital data...</p>
        </div>
      </div>
    );
  }

  const stats = calculateStats();

  const handleChatbotRecommendation = (recommendedBeds: string[]) => {
    setChatbotRecommendedBeds(recommendedBeds);
  };

  const clearChatbotRecommendation = () => {
    setChatbotRecommendedBeds(null);
  };

  return (
    <Router>
      <div className="min-h-screen bg-[#070B14] text-white font-sans relative overflow-hidden selection:bg-cyan-500/30">
        
        {/* Core color grading: deep darks mixing with vibrant ambient light meshes */}
        <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
          <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-blue-600/30 rounded-full blur-[120px] mix-blend-screen mix-blend-color-dodge opacity-50" />
          <div className="absolute bottom-[10%] right-[-5%] w-[45%] h-[45%] bg-emerald-600/20 rounded-full blur-[140px] mix-blend-color-dodge opacity-60" />
          <div className="absolute top-[40%] left-[30%] w-[30%] h-[30%] bg-indigo-600/20 rounded-full blur-[130px] mix-blend-color-dodge opacity-40" />
        </div>
        <MouseEffect />
        <HeartbeatWave />
        <Header />
        <Navigation />

        <main className="max-w-7xl mx-auto px-4 md:px-6 py-6 md:py-8 space-y-6">
          <Routes>
            <Route path="/" element={<Navigate to="/find" replace />} />
            
            <Route path="/find" element={
              <>
                {criticalAlert && <AlertBanner message={criticalAlert} severity="critical" />}

                {chatbotRecommendedBeds && (
                  <AlertBanner
                    message={`📋 Showing hospitals with recommended bed type: ${chatbotRecommendedBeds.join(', ')}. Click here to clear filter.`}
                    severity="informational"
                    onDismiss={clearChatbotRecommendation}
                  />
                )}

                <StatsDashboard stats={stats} />

                <SearchFilters
                  selectedBedType={selectedBedType}
                  onBedTypeChange={setSelectedBedType}
                  searchQuery={searchQuery}
                  onSearchChange={setSearchQuery}
                  onSearch={filterHospitals}
                />

                <OffersSection />

                <DoctorsSection />

                <div className="grid lg:grid-cols-3 gap-6">
                  <div className="lg:col-span-2 space-y-4">
                    <div className="flex items-center justify-between mb-4">
                      <h2 className="text-xl md:text-2xl font-bold text-white">
                        Available Hospitals ({filteredHospitals.length})
                      </h2>
                      <button className="text-blue-400 hover:text-blue-300 text-sm font-medium">
                        Sort by distance
                      </button>
                    </div>

                    {filteredHospitals.length > 0 ? (
                      filteredHospitals.map((hospital) => (
                        <HospitalCard
                          key={hospital.id}
                          hospital={hospital}
                          onBookNow={setSelectedHospital}
                        />
                      ))
                    ) : (
                      <div className="bg-slate-900/40 backdrop-blur-md shadow-sm rounded-xl p-12 text-center border border-slate-800/50 relative z-10">
                        <p className="text-slate-300 font-medium text-lg">No hospitals found matching your criteria</p>
                        <p className="text-slate-500 text-sm mt-2">Try adjusting your filters</p>
                      </div>
                    )}
                  </div>

                  <div className="lg:col-span-1 h-full min-h-[260px]">
                    <MapSection hospitals={filteredHospitals} onMarkerClick={setSelectedHospital} />
                  </div>
                </div>

                <ReviewsSection />
              </>
            } />

            <Route path="/emergency" element={
              <EmergencyView hospitals={hospitals} onBookNow={setSelectedHospital} />
            } />

            <Route path="/portal" element={
              <HospitalPortal 
                hospitals={hospitals} 
                onUpdateBed={handleUpdateBed} 
              />
            } />
          </Routes>
        </main>

      {selectedHospital && (
        <BookingModal hospital={selectedHospital} onClose={() => setSelectedHospital(null)} />
      )}

      {/* AI Medical Triage Chatbot */}
      <AIChatbot onRecommendationChange={handleChatbotRecommendation} />
      </div>
    </Router>
  );
}

export default App;
