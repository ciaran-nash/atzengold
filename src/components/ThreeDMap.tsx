import { useState, useMemo, useEffect } from 'react';
import { 
  Building2, 
  MapPin, 
  Search, 
  Volume2, 
  VolumeX, 
  Check, 
  Bell, 
  BellOff, 
  Filter, 
  Flame, 
  RotateCcw,
  Sparkles,
  Utensils,
  PawPrint,
  Compass,
  Layers,
  ShoppingBag,
  Terminal,
  Activity,
  Heart,
  Truck,
  Radio,
  Coffee
} from 'lucide-react';

const renderSpotIcon = (type: string, isSelectedPin: boolean) => {
  const iconClass = `h-3.5 w-3.5 shrink-0 ${isSelectedPin ? 'text-zinc-950 font-bold' : 'text-brand-primary-500 font-bold'}`;
  if (type === 'Späti') return <ShoppingBag className={iconClass} />;
  if (type === 'Biergarten') return <Compass className={iconClass} />;
  return <Flame className={iconClass} />;
};
import { Venue, City, Language, BeerType, BeerStock } from '../types';
import { translations } from '../constants/translations';
import { motion, AnimatePresence } from 'motion/react';
import { WheatDivider } from './ornaments/WheatDivider';

// Pre-defined set of high-quality samplevenues equipped with multiple beer varieties
const INITIAL_VENUES: Venue[] = [
  // Franconia (Fürth / Nuremberg)
  {
    id: 'f1',
    name: 'Atzenhof Braustüberl',
    city: 'Franconia',
    type: 'Biergarten',
    address: 'Atzenhofer Str. 12, 90768 Fürth',
    district: 'Atzenhof',
    amenities: { outdoor: true, dogFriendly: true, food: true },
    stockLevel: 'full',
    beers: [
      { id: 'hell', name: 'Atzengold Hell', stockLevel: 'full' },
      { id: 'dunkel', name: 'Atzengold Dunkel (Tradition)', stockLevel: 'full' },
      { id: 'alkoholfrei', name: 'Atzengold Alkoholfrei', stockLevel: 'low' }
    ],
    lastUpdated: '10 Min.',
    coordinates: { x: 25, y: 35, z: 2 }
  },
  {
    id: 'f2',
    name: 'Mo\'s Kicker-Kneipe',
    city: 'Franconia',
    type: 'Kneipe',
    address: 'Gustavstraße 18, 90762 Fürth',
    district: 'Altstadt',
    amenities: { outdoor: true, dogFriendly: true, food: false },
    stockLevel: 'low',
    beers: [
      { id: 'hell', name: 'Atzengold Hell', stockLevel: 'low' },
      { id: 'dunkel', name: 'Atzengold Dunkel (Tradition)', stockLevel: 'empty' },
      { id: 'alkoholfrei', name: 'Atzengold Alkoholfrei', stockLevel: 'full' }
    ],
    lastUpdated: '2 Min.',
    coordinates: { x: 50, y: 65, z: 1.5 }
  },
  {
    id: 'f3',
    name: 'Pegnitz Späti',
    city: 'Franconia',
    type: 'Späti',
    address: 'Gostenhofer Hauptstraße 44, 90443 Nürnberg',
    district: 'Gostenhof',
    amenities: { outdoor: false, dogFriendly: true, food: false },
    stockLevel: 'full',
    beers: [
      { id: 'hell', name: 'Atzengold Hell', stockLevel: 'full' },
      { id: 'dunkel', name: 'Atzengold Dunkel (Tradition)', stockLevel: 'low' },
      { id: 'alkoholfrei', name: 'Atzengold Alkoholfrei', stockLevel: 'full' }
    ],
    lastUpdated: '45 Min.',
    coordinates: { x: 75, y: 30, z: 1 }
  },
  {
    id: 'f4',
    name: 'Biergarten Zum Kutscher',
    city: 'Franconia',
    type: 'Biergarten',
    address: 'Königstraße 112, 90762 Fürth',
    district: 'Dambach',
    amenities: { outdoor: true, dogFriendly: true, food: true },
    stockLevel: 'empty',
    beers: [
      { id: 'hell', name: 'Atzengold Hell', stockLevel: 'empty' },
      { id: 'dunkel', name: 'Atzengold Dunkel (Tradition)', stockLevel: 'empty' },
      { id: 'alkoholfrei', name: 'Atzengold Alkoholfrei', stockLevel: 'empty' }
    ],
    lastUpdated: 'Just now',
    coordinates: { x: 45, y: 15, z: 2.2 }
  },
  
  // Berlin
  {
    id: 'b1',
    name: 'Atzen-Späti 36',
    city: 'Berlin',
    type: 'Späti',
    address: 'Oranienstraße 185, 10999 Berlin',
    district: 'Kreuzberg 36',
    amenities: { outdoor: false, dogFriendly: true, food: false },
    stockLevel: 'full',
    beers: [
      { id: 'hell', name: 'Atzengold Hell', stockLevel: 'full' },
      { id: 'dunkel', name: 'Atzengold Dunkel (Tradition)', stockLevel: 'low' },
      { id: 'alkoholfrei', name: 'Atzengold Alkoholfrei', stockLevel: 'full' }
    ],
    lastUpdated: '12 Min.',
    coordinates: { x: 30, y: 40, z: 1.2 }
  },
  {
    id: 'b2',
    name: 'Göhrener Eck',
    city: 'Berlin',
    type: 'Bar',
    address: 'Göhrener Str. 6, 10437 Berlin',
    district: 'Prenzlauer Berg',
    amenities: { outdoor: true, dogFriendly: true, food: true },
    stockLevel: 'low',
    beers: [
      { id: 'hell', name: 'Atzengold Hell', stockLevel: 'low' },
      { id: 'dunkel', name: 'Atzengold Dunkel (Tradition)', stockLevel: 'low' },
      { id: 'alkoholfrei', name: 'Atzengold Alkoholfrei', stockLevel: 'full' }
    ],
    lastUpdated: '5 Min.',
    coordinates: { x: 65, y: 55, z: 1.8 }
  },
  {
    id: 'b3',
    name: 'Späti am Boxhagener Platz',
    city: 'Berlin',
    type: 'Späti',
    address: 'Krossener Str. 22, 10245 Berlin',
    district: 'Friedrichshain',
    amenities: { outdoor: true, dogFriendly: true, food: false },
    stockLevel: 'full',
    beers: [
      { id: 'hell', name: 'Atzengold Hell', stockLevel: 'full' },
      { id: 'dunkel', name: 'Atzengold Dunkel (Tradition)', stockLevel: 'full' },
      { id: 'alkoholfrei', name: 'Atzengold Alkoholfrei', stockLevel: 'full' }
    ],
    lastUpdated: '1 Hour',
    coordinates: { x: 45, y: 75, z: 1 }
  },
  {
    id: 'b4',
    name: 'Kneipe Weddinger Jungs',
    city: 'Berlin',
    type: 'Kneipe',
    address: 'Müllerstraße 138, 13353 Berlin',
    district: 'Wedding',
    amenities: { outdoor: false, dogFriendly: false, food: true },
    stockLevel: 'empty',
    beers: [
      { id: 'hell', name: 'Atzengold Hell', stockLevel: 'empty' },
      { id: 'dunkel', name: 'Atzengold Dunkel (Tradition)', stockLevel: 'empty' },
      { id: 'alkoholfrei', name: 'Atzengold Alkoholfrei', stockLevel: 'low' }
    ],
    lastUpdated: '3 Min.',
    coordinates: { x: 20, y: 20, z: 1.6 }
  }
];

interface ThreeDMapProps {
  lang: Language;
  onTriggerNotification: (message: string) => void;
}

export default function ThreeDMap({ lang, onTriggerNotification }: ThreeDMapProps) {
  const t = translations[lang];
  
  // App States
  const [selectedCity, setSelectedCity] = useState<City>('Franconia');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedType, setSelectedType] = useState<string>('all');
  const [selectedVenueId, setSelectedVenueId] = useState<string | null>(null);
  
  // Filter amenities
  const [outdoorFilter, setOutdoorFilter] = useState(false);
  const [dogFriendlyFilter, setDogFriendlyFilter] = useState(false);
  const [foodFilter, setFoodFilter] = useState(false);
  
  // Real-time inventory status
  const [venues, setVenues] = useState<Venue[]>(INITIAL_VENUES);
  const [subscribedVenues, setSubscribedVenues] = useState<Record<string, boolean>>({
    'f1': true, // Auto-subscribe to a couple for immediate demo representation
    'b2': true
  });
  
  // User Alert Configuration
  const [preferredBeer, setPreferredBeer] = useState<BeerType>('hell');
  const [liveLogs, setLiveLogs] = useState<string[]>([
    "📢 System online: Atzengold GPS & Multi-Beer Tracker initialized.",
    "📡 Listening to live partner terminal events.",
    "💡 Tip: Select your preferred beer & subscribe to venues to receive priority restock alerts."
  ]);
  
  // 3D Tilt View Angle State
  const [is3DView, setIs3DView] = useState(true);

  // Filter venues based on user state
  const filteredVenues = useMemo(() => {
    return venues.filter(v => {
      // City check
      if (v.city !== selectedCity) return false;
      
      // Search query check (name or district)
      if (searchQuery) {
        const query = searchQuery.toLowerCase();
        const matchName = v.name.toLowerCase().includes(query);
        const matchDist = v.district.toLowerCase().includes(query);
        const matchAddr = v.address.toLowerCase().includes(query);
        if (!matchName && !matchDist && !matchAddr) return false;
      }
      
      // Type filter
      if (selectedType !== 'all') {
        if (selectedType === 'Kneipe' && v.type !== 'Kneipe' && v.type !== 'Bar') return false;
        if (selectedType === 'Späti' && v.type !== 'Späti') return false;
        if (selectedType === 'Biergarten' && v.type !== 'Biergarten') return false;
      }
      
      // Amenities check
      if (outdoorFilter && !v.amenities.outdoor) return false;
      if (dogFriendlyFilter && !v.amenities.dogFriendly) return false;
      if (foodFilter && !v.amenities.food) return false;
      
      return true;
    });
  }, [venues, selectedCity, searchQuery, selectedType, outdoorFilter, dogFriendlyFilter, foodFilter]);

  // Handle selected spot default
  useEffect(() => {
    if (filteredVenues.length > 0) {
      // Find matches
      const exists = filteredVenues.some(v => v.id === selectedVenueId);
      if (!exists) {
        setSelectedVenueId(filteredVenues[0].id);
      }
    } else {
      setSelectedVenueId(null);
    }
  }, [filteredVenues, selectedVenueId]);

  // Selected venue details
  const selectedVenueDetails = useMemo(() => {
    return venues.find(v => v.id === selectedVenueId) || null;
  }, [venues, selectedVenueId]);

  // Subscribed venues count
  const subscribedLocationsCount = useMemo(() => {
    return Object.values(subscribedVenues).filter(Boolean).length;
  }, [subscribedVenues]);

  // Push new lines into the live log box
  const addLog = (text: string) => {
    const timestamp = new Date().toLocaleTimeString('de-DE', { hour12: false });
    setLiveLogs(prev => [`[${timestamp}] ${text}`, ...prev.slice(0, 19)]);
  };

  // Restock logic for a specific beer variety
  const handleBeerRestock = (venueId: string, beerId: BeerType, forceFull: boolean = false) => {
    const venue = venues.find(v => v.id === venueId);
    if (!venue) return;

    let updatedBeerStock: 'full' | 'low' | 'empty' = 'full';
    
    setVenues(prev => prev.map(v => {
      if (v.id === venueId) {
        const updatedBeers = v.beers.map(b => {
          if (b.id === beerId) {
            // Determine next stock state
            let nextStock: 'full' | 'low' | 'empty' = 'full';
            if (!forceFull) {
              if (b.stockLevel === 'empty') nextStock = 'full';
              else if (b.stockLevel === 'low') nextStock = 'full';
              else nextStock = 'low';
            }
            updatedBeerStock = nextStock;
            return { ...b, stockLevel: nextStock };
          }
          return b;
        });

        // Recalculate Legacy composite stock level for map colors representation
        const hasFull = updatedBeers.some(b => b.stockLevel === 'full');
        const hasLow = updatedBeers.some(b => b.stockLevel === 'low');
        const compositeStock: 'full' | 'low' | 'empty' = hasFull ? 'full' : hasLow ? 'low' : 'empty';

        return {
          ...v,
          beers: updatedBeers,
          stockLevel: compositeStock,
          lastUpdated: 'Ganz frisch'
        };
      }
      return v;
    }));

    const beerObj = venue.beers.find(b => b.id === beerId);
    const beerName = beerObj ? beerObj.name : beerId;

    // Log the event in our retro telemetry logger
    addLog(`[RESTOCK EVENT] "${venue.name}" in ${venue.district} updated status of (${beerName}) to [${updatedBeerStock.toUpperCase()}].`);

    // Priority Check: Does the user have active interest in this location or this beer?
    const userIsInterestedInLocation = !!subscribedVenues[venueId];
    const userPrefersThisBeer = beerId === preferredBeer;

    if (updatedBeerStock === 'full') {
      if (userPrefersThisBeer) {
        // High-Priority Favorite Beer Restock Toast Notification!
        const alertMsg = lang === 'en'
          ? `🏆 PRIORITY RESTOCK ALERT! Your favorite "${beerName}" is fully back on tap at "${venue.name}" (${venue.district})! Grab your crew!`
          : lang === 'de-BY'
          ? `🏆 PROST-ALARM! Dei Lieblingsbier "${beerName}" gits wieder randvoll vom Fass im "${venue.name}" (${venue.district})! Geh schnell hie!`
          : `🏆 FAVORITEN-ALARM! Dein bevorzugtes "${beerName}" ist wieder frisch eingetroffen bei "${venue.name}" (${venue.district})! Guten Durst!`;
        
        onTriggerNotification(alertMsg);
        addLog(`🔥 [PRIORITY EMITTED] User expressed interest in ${beerName}. Restock match dispatched to user.`);
      } else if (userIsInterestedInLocation) {
        // Location subscription restock notification
        const alertMsg = lang === 'en'
          ? `🔔 RESTOCK WATCH: Fresh crates of Atzengold beer arrived at your subscribed venue: "${venue.name}"!`
          : lang === 'de-BY'
          ? `🔔 WECKER-ALARM: Frischer Atzengold Nachschub is eingetroffen bei deiner Kneipen: "${venue.name}"!`
          : `🔔 RESTOCK-WECKER: Ein frischer Schwung Atzengold-Kisten wurde gerade abgeliefert bei: "${venue.name}"!`;
          
        onTriggerNotification(alertMsg);
        addLog(`📡 [ALARM DISPATCHED] Restock alerts sent to location subscribers of "${venue.name}".`);
      }
    }
  };

  // Toggle Restock Notification subscription
  const toggleNotificationSubscription = (id: string, name: string) => {
    setSubscribedVenues(prev => {
      const active = !prev[id];
      if (active) {
        const text = lang === 'en' 
          ? `Subscribed to restock alerts for ${name}! We'll ping you the second the brewery truck rolls in.`
          : lang === 'de-BY'
          ? `Verfolgst jetzt "${name}"! Wir hauen dir a Nachricht raus, sobald frische Fässer abgeladen wern.`
          : `Restock-Wecker für "${name}" aktiviert! Wir senden dir eine Push-Benachrichtigung, sobald frisches Hopfen eintrifft.`;
        onTriggerNotification(text);
        addLog(`🔔 user subscribed to live alert stream of: "${name}".`);
      } else {
        addLog(`🔕 user unsubscribed from: "${name}".`);
      }
      return {
        ...prev,
        [id]: active
      };
    });
  };

  // Simulate an automated brewery truck route updating random partner taps
  const simulateLiveTruckDelivery = () => {
    // Pick 1-2 random locations and restock their empty or low beers
    setLiveLogs(prev => [`🚛 [TRUCK ROUTE] Atzengold logistics truck departed Nuremberg warehouse.`, ...prev]);
    
    setTimeout(() => {
      const randomIndex = Math.floor(Math.random() * venues.length);
      const randomVenue = venues[randomIndex];
      
      const beerIds: BeerType[] = ['hell', 'dunkel', 'alkoholfrei'];
      const randomBeerId = beerIds[Math.floor(Math.random() * beerIds.length)];
      
      handleBeerRestock(randomVenue.id, randomBeerId, true);
    }, 1200);
  };

  // Restock All empty spots to fast play
  const restockAllDrySpots = () => {
    setLiveLogs(prev => ["⚡ [OVERRIDE PREP] Emergency restock command received. Deploying draft logistics.", ...prev]);
    
    venues.forEach(v => {
      // Find empty beers and fill them up!
      v.beers.forEach(b => {
        if (b.stockLevel === 'empty') {
          handleBeerRestock(v.id, b.id, true);
        }
      });
    });

    const text = lang === 'en'
      ? `🚚 Emergency Restock completed! All taps replenished with fresh Kellerbier!`
      : `🚚 Blitz-Nachschub erfolgreich! Alle Standorte haben wieder frische Kisten erhalten!`;
    onTriggerNotification(text);
  };

  return (
    <section id="map-finder" className="relative bg-texture-paper py-24 px-4 md:px-8 overflow-hidden">
      {/* Dynamic backdrop using misregistration effects */}
      <div className="absolute inset-0 pointer-events-none opacity-20" style={{
        backgroundImage: 'radial-gradient(circle at 50% 50%, var(--color-ink) 1px, transparent 1px)',
        backgroundSize: '24px 24px'
      }} />
      <div className="absolute -top-[10%] -left-[10%] w-[120%] h-[120%] bg-gradient-to-b from-brand-light-200/50 to-transparent pointer-events-none mix-blend-overlay" />
      <div className="max-w-7xl mx-auto relative z-10">
        {/* Section Header */}
        <div className="max-w-2xl mb-16 relative">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-brand-light-300/80 mb-6 transform -rotate-2">
            <Radio className="h-4 w-4 text-brand-dark-900 animate-pulse" />
            <span className="text-sm font-mono font-bold text-brand-dark-900 tracking-widest uppercase">Live Supply Grid</span>
          </div>
          <h2 className="text-5xl sm:text-7xl font-black uppercase text-brand-dark-900 font-heading leading-none mb-6 tracking-tighter mix-blend-multiply">
            FIND THE <span className="text-[var(--color-accent)]">GOLD</span>
          </h2>
          <p className="text-xl font-bold font-sans text-brand-dark-800 max-w-xl">
            Real-time tracking of our kegs and bottles across the city. Green means go. Red means you're too late.
          </p>
          <div className="mt-8 max-w-xs">
            <WheatDivider />
          </div>
        </div>

        {/* Main Grid: Control bar + Left Finder + Right interactive map */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          
          {/* Filter, list, and details column (Left Side, 5 Cols) */}
          <div className="lg:col-span-5 flex flex-col space-y-6">
            
            {/* Interactive Control Panel */}
            <div className="bg-brand-light-300/80 backdrop-blur-sm p-6 relative rounded-xl border border-brand-dark-900/10 mix-blend-multiply">
              <div className="absolute -top-3 -right-3 bg-[var(--color-accent)] text-brand-dark-900 text-[10px] font-mono font-bold px-3 py-1.5 rotate-3">
                FILTERS
              </div>
              <h3 className="text-lg font-black text-brand-dark-900 uppercase font-heading mb-4 flex items-center gap-2">
                <Filter className="h-5 w-5 text-brand-dark-900" />
                Network Filters
              </h3>
              
              {/* City Selection Toggle */}
              <div className="flex p-1 bg-brand-light-200 rounded-lg mb-6 shadow-inner border border-brand-dark-900/10">
                <button
                  onClick={() => setSelectedCity('Franconia')}
                  className={`relative flex-1 py-2 text-xs font-mono font-bold uppercase transition-all z-10 rounded-md ${
                    selectedCity === 'Franconia' ? 'bg-brand-dark-900 text-brand-light-200 shadow-md' : 'text-brand-dark-600 hover:text-brand-dark-900'
                  }`}
                >
                  Franconia
                </button>
                <button
                  onClick={() => setSelectedCity('Berlin')}
                  className={`relative flex-1 py-2 text-xs font-mono font-bold uppercase transition-all z-10 rounded-md ${
                    selectedCity === 'Berlin' ? 'bg-brand-dark-900 text-brand-light-200 shadow-md' : 'text-brand-dark-600 hover:text-brand-dark-900'
                  }`}
                >
                  Berlin
                </button>
              </div>

              {/* Filter toggles (Späti, Biergarten, Kneipe) */}
              <div className="space-y-3">
                <label className="flex items-center justify-between p-3 bg-brand-light-200 rounded-lg cursor-pointer hover:bg-brand-light-100 transition-colors group border border-brand-dark-900/5 shadow-sm">
                  <div className="flex items-center gap-3">
                    <span className="text-xl group-hover:scale-110 transition-transform">🏪</span>
                    <span className="text-sm font-bold text-brand-dark-900 font-sans uppercase">Spätis & Shops</span>
                  </div>
                  <div className={`w-10 h-5 rounded-full p-0.5 transition-colors ${selectedType === 'Späti' ? 'bg-brand-dark-900' : 'bg-brand-dark-900/20'}`}>
                    <div className={`w-4 h-4 rounded-full bg-white transition-transform ${selectedType === 'Späti' ? 'translate-x-5' : 'translate-x-0'}`} />
                  </div>
                </label>
                
                <label className="flex items-center justify-between p-3 bg-brand-light-200 rounded-lg cursor-pointer hover:bg-brand-light-100 transition-colors group border border-brand-dark-900/5 shadow-sm">
                  <div className="flex items-center gap-3">
                    <span className="text-xl group-hover:scale-110 transition-transform">🌳</span>
                    <span className="text-sm font-bold text-brand-dark-900 font-sans uppercase">Biergärten</span>
                  </div>
                  <div className={`w-10 h-5 rounded-full p-0.5 transition-colors ${selectedType === 'Biergarten' ? 'bg-brand-dark-900' : 'bg-brand-dark-900/20'}`}>
                    <div className={`w-4 h-4 rounded-full bg-white transition-transform ${selectedType === 'Biergarten' ? 'translate-x-5' : 'translate-x-0'}`} />
                  </div>
                </label>

                <label className="flex items-center justify-between p-3 bg-brand-light-200 rounded-lg cursor-pointer hover:bg-brand-light-100 transition-colors group border border-brand-dark-900/5 shadow-sm">
                  <div className="flex items-center gap-3">
                    <span className="text-xl group-hover:scale-110 transition-transform">🍻</span>
                    <span className="text-sm font-bold text-brand-dark-900 font-sans uppercase">Kneipen & Bars</span>
                  </div>
                  <div className={`w-10 h-5 rounded-full p-0.5 transition-colors ${selectedType === 'Kneipe' ? 'bg-brand-dark-900' : 'bg-brand-dark-900/20'}`}>
                    <div className={`w-4 h-4 rounded-full bg-white transition-transform ${selectedType === 'Kneipe' ? 'translate-x-5' : 'translate-x-0'}`} />
                  </div>
                </label>
              </div>
            </div>

            {/* Dynamic Results List */}
            <div className="flex-1 min-h-[300px] bg-brand-light-200 rounded-xl flex flex-col relative overflow-hidden border border-brand-dark-900/10 shadow-sm mix-blend-multiply">
              <div className="p-4 border-b border-brand-dark-900/10 bg-brand-light-300 flex justify-between items-center">
                <h3 className="text-sm font-black text-brand-dark-900 uppercase tracking-widest flex items-center gap-2 font-heading">
                  <MapPin className="h-4 w-4 text-brand-dark-900" />
                  Active Locations
                </h3>
                <span className="text-[10px] font-mono text-brand-dark-900 bg-brand-dark-900/5 px-2 py-1 rounded-full">
                  {filteredVenues.length} {filteredVenues.length === 1 ? 'SPOT' : 'SPOTS'}
                </span>
              </div>
              
              <div className="flex-1 overflow-y-auto p-4 space-y-4 custom-scrollbar bg-transparent">
                {filteredVenues.length === 0 ? (
                  <div className="h-full flex flex-col items-center justify-center text-brand-dark-600 space-y-2 p-8 text-center">
                    <Coffee className="h-8 w-8 opacity-20" />
                    <p className="text-sm font-mono font-bold uppercase">No locations match your current filters.</p>
                  </div>
                ) : (
                  filteredVenues.map((v) => (
                    <div 
                      key={`list-${v.id}`}
                      onClick={() => setSelectedVenueId(v.id)}
                      className={`p-4 rounded-xl transition-all cursor-pointer group relative ${
                        selectedVenueId === v.id 
                          ? 'bg-brand-light-300 border border-[var(--color-accent)] shadow-md -translate-y-1' 
                          : 'bg-white border border-brand-dark-900/5 hover:shadow-md hover:-translate-y-1'
                      }`}
                    >
                      <div className="flex justify-between items-start mb-2">
                        <h4 className="font-black text-brand-dark-900 text-lg uppercase leading-none font-heading">
                          {v.name}
                        </h4>
                        <span className={`text-[10px] font-mono font-bold uppercase px-2 py-0.5 rounded-full ${
                          v.stockLevel === 'full' ? 'bg-emerald-100 text-emerald-800' : 
                          v.stockLevel === 'low' ? 'bg-amber-100 text-amber-800' : 
                          'bg-red-100 text-red-800'
                        }`}>
                          {v.stockLevel}
                        </span>
                      </div>
                      
                      <div className="flex justify-between items-end mt-4">
                        <p className="text-xs text-brand-dark-700 font-mono font-bold flex items-center gap-1 uppercase">
                          {v.type === 'Späti' ? '🏪' : v.type === 'Biergarten' ? '🌳' : '🍻'} {v.type}
                        </p>
                        
                        <button 
                          onClick={(e) => {
                            e.stopPropagation();
                            toggleNotificationSubscription(v.id, v.name);
                          }}
                          className={`text-[10px] font-bold uppercase tracking-wider px-3 py-1.5 rounded-full transition-all flex items-center gap-1 ${
                            subscribedVenues[v.id] 
                              ? 'bg-brand-dark-900 text-brand-light-200' 
                              : 'bg-brand-light-200 text-brand-dark-900 hover:bg-brand-light-300'
                          }`}
                        >
                          <Bell className={`h-3 w-3 ${subscribedVenues[v.id] ? 'fill-current' : ''}`} />
                          {subscribedVenues[v.id] ? 'Subscribed' : 'Alert Me'}
                        </button>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>

          {/* Interactive Isometric / flat custom map column (Right Side, 7 Cols) */}
          <div className="lg:col-span-7 flex flex-col">
            <div className="relative flex-1 min-h-[480px] lg:min-h-full rounded-3xl bg-texture-paper p-1.5 shadow-[0_8px_30px_rgb(0,0,0,0.04)] flex flex-col border border-brand-dark-900/10 mix-blend-multiply">
              <div 
                className="relative flex-1 rounded-[calc(1.5rem-0.375rem)] border border-brand-dark-900/5 bg-brand-light-200/50 p-6 overflow-hidden flex flex-col justify-between"
              >
                {/* Overlay brand logo watermark */}
                <div className="absolute top-5 right-5 pointer-events-none select-none z-10 text-right opacity-15">
                  <p className="text-xl font-black font-sans tracking-tight text-brand-dark-900 leading-none">ATZENGOLD</p>
                  <p className="text-[10px] font-mono text-magenta">MAP SYSTEM // V2.2</p>
                </div>

                {/* Grid map stage context */}
                <div className="absolute top-4 left-4 z-10 bg-brand-light-300/80 px-4 py-2 rounded-full border border-brand-dark-900/10 backdrop-blur-md shadow-sm">
                  <p className="text-xs font-mono text-brand-dark-900 flex items-center gap-2 uppercase font-bold">
                    <span className="h-2 w-2 rounded-full bg-red-500 animate-pulse" />
                    Showing: {selectedCity === 'Franconia' ? 'Franconia (Fürth/Nürnberg)' : 'Berlin Core'}
                  </p>
                </div>

                {/* Map Canvas Outer Boundary */}
                <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                  <div className="absolute h-[80%] w-[80%] rounded-full bg-gradient-to-tr from-magenta/5 to-transparent blur-3xl opacity-60" />
                </div>

                <div className="relative w-full h-[380px] lg:h-[400px] mx-auto flex items-center justify-center">
                  <div 
                    className="relative w-full max-w-[500px] h-[350px] transition-all duration-700 ease-out flex items-center justify-center transform-gpu"
                    style={{
                      transform: is3DView 
                        ? 'perspective(1000px) rotateX(46deg) rotateY(-5deg) rotateZ(-12deg)'
                        : 'perspective(1000px) rotateX(0deg) rotateY(0deg) rotateZ(0deg)',
                    }}
                  >
                    <div 
                      className="absolute inset-0 rounded-3xl bg-texture-paper p-4 pointer-events-auto flex flex-col justify-between border border-brand-dark-900/10"
                      style={{ boxShadow: '0 20px 40px oklch(0 0 0 / 0.2)' }}
                    >
                      <div 
                        className="absolute inset-0 rounded-3xl bg-[size:24px_24px] opacity-30 pointer-events-none" 
                        style={{ backgroundImage: 'radial-gradient(var(--color-ink) 1px, transparent 1px)' }}
                      />
                      
                      <div className="absolute inset-x-0 top-1/3 h-5 bg-brand-light-300 border-y border-brand-dark-900/80 transform translate-y-2 pointer-events-none rotate-6" />
                      <div className="absolute inset-y-0 left-1/4 w-4 bg-brand-light-300 border-x border-brand-dark-900/80 transform translate-x-4 pointer-events-none -rotate-12" />
                      <div className="absolute inset-y-0 left-2/3 w-6 bg-magenta/10 border-x border-magenta/20 transform translate-x-2 pointer-events-none rotate-45 flex items-center justify-center">
                        <span className="text-[9px] text-magenta/30 tracking-widest font-mono uppercase whitespace-nowrap rotate-90 select-none">
                          {selectedCity === 'Franconia' ? 'PEGNITZ CANAL' : 'SPREE RIVERWAY'}
                        </span>
                      </div>

                      <div className="absolute top-10 left-10 text-[10px] uppercase font-mono text-brand-dark-600 tracking-wider rotate-12 select-none pointer-events-none">
                        {selectedCity === 'Franconia' ? '📍 FÜ-Atzenhof' : '📍 X-Berg 36'}
                      </div>
                      <div className="absolute bottom-16 right-16 text-[10px] uppercase font-mono text-brand-dark-600 tracking-wider -rotate-6 select-none pointer-events-none">
                        {selectedCity === 'Franconia' ? '🏰 Kaiserburg' : '🗼 Alexanderplatz'}
                      </div>

                      {/* Animated Hotspot Pins Overlay */}
                      <div className="absolute inset-0 p-6 pointer-events-auto">
                        {filteredVenues.map((v) => {
                          const isSelected = v.id === selectedVenueId;
                          const isSubscribed = !!subscribedVenues[v.id];
                          
                          // Icon mapping
                          const iconText = v.type === 'Späti' ? '🏪' : v.type === 'Biergarten' ? '🌳' : '🍻';

                          // Stock colors based on whether preferred beer is stocked!
                          const preferredBeerStock = v.beers?.find(b => b.id === preferredBeer)?.stockLevel || 'full';
                          
                          let glowColor = 'bg-emerald-500 ring-emerald-400/40 text-emerald-400';
                          if (preferredBeerStock === 'low') {
                            glowColor = 'bg-magenta ring-magenta/40 text-magenta';
                          } else if (preferredBeerStock === 'empty') {
                            glowColor = 'bg-red-500 ring-red-400/40 text-red-500';
                          }

                          // Determine unique position
                          const styleX = `${v.coordinates.x}%`;
                          const styleY = `${v.coordinates.y}%`;

                          return (
                            <div
                              key={v.id}
                              className="absolute transition-all duration-300 transform -translate-x-1/2 -translate-y-1/2 cursor-pointer z-20 group"
                              style={{ left: styleX, top: styleY }}
                              onClick={(e) => {
                                e.stopPropagation();
                                setSelectedVenueId(v.id);
                              }}
                            >
                              
                              {/* Visual Hotspot 3D Stack */}
                              <div className="relative flex flex-col items-center">
                                
                                {/* Glowing Ring Ripple */}
                                <span className={`absolute inline-flex h-12 w-12 rounded-full opacity-60 animate-ping pointer-events-none ${
                                  isSelected ? 'bg-magenta/20' : 'bg-transparent'
                                }`} />

                                {/* Glowing Pin Bubble */}
                                <div 
                                  className={`flex items-center justify-center p-2 rounded-xl transition-all duration-300 border shadow-lg ${
                                    isSelected 
                                      ? 'bg-magenta text-zinc-950 border-magenta scale-125 z-30 ring-4 ring-magenta/30' 
                                      : 'bg-brand-light-300 hover:bg-zinc-850 text-brand-dark-900 border-brand-dark-900'
                                    }`}
                                  style={{
                                    // Counteract tilt perspective so labels face the reader cleanly
                                    transform: is3DView 
                                      ? 'rotateZ(12deg) rotateY(0) rotateX(-46deg) translateZ(10px)'
                                      : 'none',
                                  }}
                                >
                                  {renderSpotIcon(v.type, isSelected)}
                                  
                                  {/* Micro-led notifier representing preferred beer's live stock! */}
                                  <span className={`absolute -top-1 -right-1 h-3 w-3 rounded-full border border-zinc-950 ${glowColor}`} />
                                  
                                  {/* Active notification bell indicator */}
                                  {isSubscribed && (
                                    <span className="absolute -bottom-1 -left-1 flex h-4 w-4 items-center justify-center rounded-full bg-magenta text-zinc-950 text-[8px] font-bold ring-1 ring-zinc-950">
                                      <Bell className="h-2.5 w-2.5 fill-current" strokeWidth={1.2} />
                                    </span>
                                  )}
                                </div>

                                {/* Rich Interactive Pin Popup Details Bubble */}
                                {isSelected && (
                                  <div 
                                    className="absolute -top-44 bg-brand-light-200/95 backdrop-blur-md border border-brand-dark-900/10 text-left p-4 rounded-2xl w-56 z-50 animate-scaleUp pointer-events-auto cursor-default font-sans shadow-xl"
                                    style={{
                                      transform: is3DView 
                                        ? 'rotateZ(12deg) rotateY(0) rotateX(-46deg) translateY(-20px)'
                                        : 'none',
                                    }}
                                    onClick={(e) => {
                                      // Prevent clicks inside popup from resetting selections
                                      e.stopPropagation();
                                    }}
                                  >
                                    <div className="flex justify-between items-start border-b border-zinc-850 pb-2 mb-2">
                                      <span className="text-[9px] font-mono font-bold text-magenta uppercase tracking-widest leading-none bg-magenta/10 px-1.5 py-0.5 rounded">
                                        {v.type}
                                      </span>
                                      <button 
                                        onClick={(e) => {
                                          e.stopPropagation();
                                          setSelectedVenueId(null);
                                        }}
                                        className="text-brand-dark-700 hover:text-brand-dark-900 text-xs leading-none p-0.5 cursor-pointer font-bold"
                                        title="Close Popup"
                                      >
                                        ✕
                                      </button>
                                    </div>
                                    
                                    <h4 className="text-xs font-black text-brand-dark-900 uppercase leading-snug tracking-tight m-0 select-none">
                                      {v.name}
                                    </h4>
                                    
                                    <p className="text-[10px] text-brand-dark-800 mt-1 select-all flex items-center gap-1">
                                      <MapPin className="h-3 w-3 text-magenta shrink-0" strokeWidth={1.2} />
                                      {v.address}
                                    </p>
                                    
                                    {/* Amenities list on the popup itself */}
                                    <div className="flex flex-wrap gap-1 mt-2 mb-1">
                                      {v.amenities.outdoor && (
                                        <span className="text-[8px] font-mono bg-brand-light-300 border border-brand-dark-900 text-zinc-350 px-1.5 py-0.5 rounded hover:text-brand-dark-900 inline-flex items-center gap-1 leading-none">
                                          <Compass className="h-2 w-2 text-brand-dark-800" strokeWidth={1.2} /> Outdoor
                                        </span>
                                      )}
                                      {v.amenities.dogFriendly && (
                                        <span className="text-[8px] font-mono bg-brand-light-300 border border-brand-dark-900 text-zinc-350 px-1.5 py-0.5 rounded hover:text-brand-dark-900 inline-flex items-center gap-1 leading-none">
                                          <PawPrint className="h-2 w-2 text-brand-dark-800" strokeWidth={1.2} /> Dogs
                                        </span>
                                      )}
                                      {v.amenities.food && (
                                        <span className="text-[8px] font-mono bg-brand-light-300 border border-brand-dark-900 text-zinc-350 px-1.5 py-0.5 rounded hover:text-brand-dark-900 inline-flex items-center gap-1 leading-none">
                                          <Utensils className="h-2 w-2 text-brand-dark-800" strokeWidth={1.2} /> Menu
                                        </span>
                                      )}
                                    </div>

                                    {/* Stock level info badge */}
                                    <div className="mt-2 text-[9px] font-mono flex items-center justify-between text-brand-dark-700 border-t border-zinc-850 pt-2 select-none">
                                      <span>Inventory:</span>
                                      <span className={`font-mono font-bold uppercase text-[8px] px-1.5 py-0.2 rounded border ${
                                        v.stockLevel === 'full' 
                                          ? 'text-emerald-400 border-emerald-500/20 bg-emerald-500/10' 
                                          : v.stockLevel === 'low' 
                                          ? 'text-magenta border-magenta/20 bg-magenta/10' 
                                          : 'text-red-550 border-red-500/20 bg-red-500/15'
                                      }`}>
                                        {v.stockLevel}
                                      </span>
                                    </div>
                                  </div>
                                )}

                                {/* Mini Name Label displayed above active hovered spots when NOT selected */}
                                {!isSelected && (
                                  <div 
                                    className="absolute -bottom-8 bg-brand-dark-900 text-brand-light-200 py-1 px-2 rounded-full text-[10px] font-mono font-bold whitespace-nowrap shadow-lg pointer-events-none transition-all duration-200 opacity-0 translate-y-1 scale-90 group-hover:opacity-100 group-hover:translate-y-0 group-hover:scale-100"
                                    style={{
                                      transform: is3DView 
                                        ? 'rotateZ(12deg) rotateY(0) rotateX(-46deg) translateY(6px)'
                                        : 'none',
                                    }}
                                  >
                                    {v.name}
                                  </div>
                                )}

                                {/* Isometric Vertical Stand Pipe to anchor pin on flat surface */}
                                {is3DView && (
                                  <div className="w-0.5 h-6 bg-gradient-to-t from-zinc-700 to-zinc-600 mt-1 opacity-60 shadow" />
                                )}

                              </div>

                            </div>
                          );
                        })}
                      </div>

                    </div>

                  </div>

                </div>

                {/* Map Help Legend Panel */}
                <div className="mt-4 bg-brand-light-200/80 p-4 rounded-2xl border border-brand-dark-900/10 flex flex-wrap justify-between items-center gap-3 z-10 backdrop-blur-md shadow-sm">
                  <span className="text-xs font-mono text-brand-dark-700 uppercase tracking-tight flex items-center gap-1.5 font-bold">
                    <Flame className="h-3 w-3 text-red-500" strokeWidth={1.2} />
                    Preferred Beer Status Indicator:
                  </span>
                  <div className="flex flex-wrap items-center gap-4 text-xs">
                    <span className="flex items-center gap-1.5 text-brand-dark-900">
                      <span className="h-2.5 w-2.5 rounded-full bg-emerald-500 border border-brand-dark-900" />
                      Preferred in Stock
                    </span>
                    <span className="flex items-center gap-1.5 text-brand-dark-900">
                      <span className="h-2.5 w-2.5 rounded-full bg-magenta border border-brand-dark-900" />
                      Preferred Low
                    </span>
                    <span className="flex items-center gap-1.5 text-brand-dark-900">
                      <span className="h-2.5 w-2.5 rounded-full bg-red-500 border border-brand-dark-900" />
                      Preferred Empty
                    </span>
                  </div>
                </div>

              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
