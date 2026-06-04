import React, { useState } from 'react';
import { 
  History, 
  Map, 
  UserCheck, 
  TrendingUp, 
  Compass, 
  Flame, 
  Users, 
  Tv, 
  Infinity, 
  ArrowRight,
  Sparkles,
  Award,
  MapPin
} from 'lucide-react';
import { StoryNode } from '../types';
import { translations } from '../constants/translations';
import { WheatDivider } from './ornaments/WheatDivider';

// High performance timeline story nodes
const STORY_NODES: StoryNode[] = [
  {
    id: 1,
    year: "2020",
    title: "Der Umzug aus Liebe",
    titleEn: "Relocating for Love",
    text: "Gabriel, ein waschechter Berliner Szene-Gastronom, bricht seine Zelte in der Hauptstadt ab und zieht für die Liebe ins fränkische Fürth. Er vermisst die Berliner Späti-Kultur, verliebt sich aber sofort in das legendär gute fränkische Bier.",
    textEn: "Gabriel, a true Berlin nightlife creative, leaves the capital behind and relocates to Fürth, Bavaria, following his heart. He misses the late-night Berlin Späti kiosks, but instantly falls for the legendary local Franconian brewing heritage.",
    tagline: "BERLIN GOES FRANKEN",
    taglineEn: "BERLIN TO BAVARIA",
    image: "Map"
  },
  {
    id: 2,
    year: "2020",
    title: "Das Atzenhof-Aha!",
    titleEn: "The Atzenhof Revelation",
    text: "Bei Erkundungstouren stolpert Gabriel über das Fürther Ortsschild 'Atzenhof'. Gänsehaut-Moment: Im Berliner Dialekt bedeutet 'Atze' bester Kumpel oder Bruder. Ursprünglich mhd. 'atzen' (zusammen essen/brotbrechen). Die perfekte Brücke war geboren!",
    textEn: "While exploring his new surroundings, Gabriel spots the Fürth district road sign: 'Atzenhof'. Goosebumps kick in: 'Atze' is famous Berlin slang for a close friend or brother! The ultimate connection between his two home turf worlds was born.",
    tagline: "STADTTEIL TRIFFT SLAENG",
    taglineEn: "DESTINY COINCIDENCE",
    image: "Compass"
  },
  {
    id: 3,
    year: "2021",
    title: "Atze trifft Mo",
    titleEn: "Atze meets Mo",
    text: "Gabriel verbündet sich mit Mo, einer lokalen Legende hinter der Bar in Fürth. Mo kennt die fränkische Kehle wie kein anderer. Zusammen perfektionieren sie das Rezept für ein ehrliches, naturtrübes Kellerbier – gebraut für die besten Kumpels.",
    textEn: "Gabriel teams up with Mo, a well-known local bartender in the Fürth scene. Mo knows the Franconian palate like nobody else. Together, they finalize a custom recipe for an authentic, unfiltered Kellerbier—crafted to be shared with brothers.",
    tagline: "FÜRTHER GASTRO-POWER",
    taglineEn: "LOCAL HOSPITALITY",
    image: "Users"
  },
  {
    id: 4,
    year: "2022",
    title: "Das Kuckucks-Prinzip",
    titleEn: "The Cuckoo Brewery Model",
    text: "Statt Millionen in eigene Tanks zu stecken, leben Gabriel & Mo das Kuckucksbrauer-Prinzip. Sie mieten freie Sude in traditionsreichen fränkischen Brauereien (z.B. in Buttenheim). Das schont Ressourcen, sichert überlegene Qualität und ehrt die alten Meister.",
    textEn: "Instead of borrowing millions for their own factory, Gabriel & Mo go 'Cuckoo'. They rent idle tank capacities from iconic, generation-old Franconian family breweries. This recycling workflow honors master brewers while keeping their product fully independent.",
    tagline: "TRANSPARENT & NACHHALTIG",
    taglineEn: "CONSCIOUS COOPERATION",
    image: "Infinity"
  },
  {
    id: 5,
    year: "Heute",
    title: "Hype in Franken statt Berlin",
    titleEn: "Franconian Hype Override",
    text: "Eigentlich war der Plan, das Bier in Berlin-Spätis großzuziehen. Doch das unfiltrierte Atzengold ist so süffig, dass die Franken selbst den Großteil austrinken! Wir erweitern ständig unsere Kapzitäten, um bald auch ganz Berlin glücklich zu machen.",
    textEn: "The original business plan was to export the entire volume to late-night Berlin Spätis. However, the locals went wild for the recipe, making Nürnberg/Fürth/Erlangen top drinkers! We are expanding tank spaces to satisfy Berlin soon.",
    tagline: "FRANCONIAN THIRST",
    taglineEn: "CULT STATUS REACHED",
    image: "Award"
  }
];

const ICON_LOOKUP: Record<string, React.ComponentType<{ className?: string }>> = {
  'Map': Map,
  'Compass': Compass,
  'Users': Users,
  'Infinity': Infinity,
  'Award': Award
};

interface StoryAndBrewProps {
  lang: 'de' | 'en';
}

export default function StoryAndBrew({ lang }: StoryAndBrewProps) {
  const t = translations[lang];
  const [activeNodeIndex, setActiveNodeIndex] = useState(1); // Default to Node 2 (Atzenhof Aha!)

  const currentNode = STORY_NODES[activeNodeIndex];

  return (
    <section id="story-narrative" className="relative bg-canvas py-24 px-6 md:px-12 overflow-hidden bg-texture-paper">
      
      <div className="relative mx-auto max-w-7xl">
        
        {/* Story Section */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-24">
          
          {/* Timeline Controls (Left Side, 6 Cols) */}
          <div className="lg:col-span-6 space-y-6">
            <div className="pb-6 mb-6">
              <div className="inline-flex items-center gap-2 bg-accent text-on-accent px-4 py-2 text-xs font-bold uppercase mb-4 animate-stamp" style={{ clipPath: 'polygon(2% 0%, 98% 2%, 100% 98%, 0% 100%)' }}>
                <History className="h-4 w-4" />
                {t.storyTitle}
              </div>
              <p className="text-sm font-bold text-ink uppercase tracking-wider font-mono opacity-80">
                {lang === 'en' ? 'BORN IN FRANCONIA, REARED ON STREETS' : 'IN FRANKEN GEBOREN, AUF DER STRASSE DAHEIM'}
              </p>
              <h3 className="text-display-lg uppercase mt-2 text-ink mb-4 font-unifraktur">
                {lang === 'en' ? 'Slang meets tradition' : 'Wo Atze auf Tradition trifft'}
              </h3>
              <div className="space-y-4 text-body-md text-ink-secondary">
                {t.storySubtitle.split('\n\n').map((paragraph, index, arr) => {
                  const isLast = index === arr.length - 1;
                  if (isLast) {
                    return (
                      <p key={index} className="font-handwritten text-3xl text-accent font-bold mt-4 animate-pulse">
                        {paragraph}
                      </p>
                    );
                  }
                  return (
                    <p key={index} className="leading-relaxed">
                      {paragraph}
                    </p>
                  );
                })}
              </div>
            </div>

            {/* Vertical Segmented Timeline Selector - Organic styling */}
            <div className="relative ml-4 py-4 space-y-8 border-l-2 border-dashed border-ink/30">
              {STORY_NODES.map((node, index) => {
                const isActive = index === activeNodeIndex;
                return (
                  <div
                    key={node.id}
                    onClick={() => setActiveNodeIndex(index)}
                    className="relative pl-8 cursor-pointer group"
                  >
                    {/* Organic indicator */}
                    <div 
                      className={`absolute left-[ -9px] top-1 h-4 w-4 rounded-full transition-all duration-300 ${
                        isActive 
                          ? 'bg-accent scale-125' 
                          : 'bg-zinc-300 group-hover:bg-zinc-400'
                      }`}
                      style={{ left: '-9px' }}
                    />

                    <div className={isActive ? 'animate-ink-reveal' : ''}>
                      <span className={`inline-block font-mono text-xs font-bold px-2 py-1 transform -rotate-1 ${
                        isActive ? 'bg-accent text-on-accent' : 'bg-zinc-200 text-ink'
                      }`}>
                        {node.year}
                      </span>
                      <span className={`ml-3 text-xs font-bold font-mono uppercase tracking-wider ${
                        isActive ? 'text-ink' : 'text-ink-mute'
                      }`}>
                        {lang === 'en' ? node.taglineEn : node.tagline}
                      </span>
                      <h4 className={`text-xl font-display mt-2 transition-colors ${
                        isActive ? 'text-ink' : 'text-ink-mute'
                      }`}>
                        {lang === 'en' ? node.titleEn : node.title}
                      </h4>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Visual Interactive split-screen panel (Right Side, 6 Cols) */}
          <div className="lg:col-span-6 relative">
            <div className="bg-canvas border border-ink/10 shadow-xl p-8 flex flex-col justify-between min-h-[420px] relative rounded-sm transform rotate-1">
                
                <div className="absolute top-0 right-0 p-8 text-ink/5 pointer-events-none">
                  {(() => {
                    const IconComp = ICON_LOOKUP[currentNode.image];
                    return IconComp ? <IconComp className="h-44 w-44" /> : null;
                  })()}
                </div>

                <div className="flex items-start gap-4 pb-6 mb-6">
                  {/* Simulated Yellow German District Sign "Fürth Atzenhof" */}
                  <div className="relative bg-accent p-3.5 text-on-accent transform -rotate-2 flex-1 text-center font-sans border-4 border-ink rounded-lg shadow-md before:absolute before:inset-[3px] before:border before:border-ink before:rounded-[4px] before:pointer-events-none">
                    <p className="text-[10px] font-bold tracking-widest uppercase border-b border-ink/30 pb-1 mb-1 relative z-10">Stadt Fürth</p>
                    <p className="text-xl font-extrabold uppercase relative z-10">Atzenhof</p>
                    <p className="text-[9px] font-bold tracking-wider mt-1 uppercase relative z-10">Ortsteil</p>
                  </div>

                  <div className="h-6 w-6 text-ink shrink-0 font-mono text-center flex items-center justify-center">
                    <Sparkles className="h-4 w-4 text-accent animate-glitch" />
                  </div>

                  {/* Simulated Berlin Subway Sign Style */}
                  <div className="bg-[#0033A0] p-4 text-white transform rotate-3 flex-1 text-center shadow-md rounded-sm">
                    <p className="text-xs font-mono tracking-widest uppercase leading-none opacity-90">SUBWAY LINE</p>
                    <p className="text-lg font-black tracking-tight mt-1">U Kreuzberg</p>
                    <span className="inline-block mt-2 bg-ink text-[8px] font-mono text-white font-bold px-2 py-0.5 rounded-sm">
                      ATZE DISTRICT
                    </span>
                  </div>
                </div>

                {/* Story Description Text */}
                <div className="space-y-4 relative z-10">
                  <span className="text-xs font-mono text-on-accent font-bold uppercase tracking-widest px-3 py-1 bg-accent transform -rotate-1 inline-block shadow-sm">
                    Node #{currentNode.id} // {currentNode.year}
                  </span>
                  
                  <h3 className="text-3xl font-unifraktur text-ink uppercase tracking-tight">
                    {lang === 'en' ? currentNode.titleEn : currentNode.title}
                  </h3>
                  
                  <p className="text-sm leading-relaxed text-ink-secondary font-sans">
                    {lang === 'en' ? currentNode.textEn : currentNode.text}
                  </p>
                </div>

                {/* Model Transparency Banner */}
                <div className="mt-8 border-t border-ink/10 pt-6 flex items-center justify-between text-xs font-mono text-ink-mute">
                  <span className="font-bold">Model: {lang === 'en' ? 'Cuckoo Brewing' : 'Kuckucks-Brauverfahren'}</span>
                  <span className="text-accent font-bold">● 100% Transparent</span>
                </div>

            </div>
            
            {/* Decorative elements behind the card */}
            <div className="absolute -inset-4 border border-ink/20 transform -rotate-1 z-[-1] rounded-sm pointer-events-none"></div>
          </div>
        </div>

        <div className="flex justify-center w-full my-16">
           <WheatDivider className="text-ink/30 w-full max-w-sm" />
        </div>

        {/* The Beer Characteristics & Breakdown Visualizer */}
        <div className="bg-canvas border border-ink/10 shadow-2xl p-8 md:p-12 mt-16 rounded-sm">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
              
              <div className="lg:col-span-6 space-y-6">
                <div>
                  <span className="inline-flex items-center gap-1.5 bg-ink text-canvas text-xs font-mono font-bold uppercase px-3 py-1 rounded-sm shadow-sm animate-stamp transform rotate-1">
                    <Award className="h-4 w-4 text-accent" /> REINHEITSGEBOT 1516
                  </span>
                  <h3 className="text-display-lg uppercase text-ink tracking-tight mt-6 font-unifraktur">
                    {t.brewTitle}
                  </h3>
                  <p className="text-ink-secondary mt-4 text-body-md">
                    {t.brewSubtitle}
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 pt-8">
                  {/* Card 1: ABV */}
                  <div className="bg-accent text-on-accent p-5 rounded-sm shadow-md hover:-translate-y-1 transition-all">
                      <span className="text-xs font-bold uppercase font-mono tracking-wider">{t.brewAbv}</span>
                      <p className="text-sm font-bold mt-2 leading-tight">{t.brewAbvDesc}</p>
                  </div>

                  {/* Card 2: Unfiltered */}
                  <div className="bg-ink text-canvas p-5 rounded-sm shadow-md hover:-translate-y-1 transition-all" style={{animationDelay: '100ms'}}>
                      <span className="text-xs font-bold uppercase font-mono tracking-wider text-zinc-300">{t.brewUnfiltered}</span>
                      <p className="text-sm font-bold mt-2 leading-tight">{t.brewUnfilteredDesc}</p>
                  </div>

                  {/* Card 3: Model */}
                  <div className="bg-canvas border border-ink/10 p-5 rounded-sm sm:col-span-2 lg:col-span-1 shadow-md hover:-translate-y-1 transition-all" style={{animationDelay: '200ms'}}>
                      <span className="text-xs font-bold text-ink-mute uppercase font-mono tracking-wider">{t.brewModel}</span>
                      <p className="text-sm font-bold text-ink mt-2 leading-tight">{t.brewModelDesc}</p>
                  </div>
                </div>
              </div>

              {/* Flavor Gauges Chart Breakdown */}
              <div className="lg:col-span-6 bg-texture-paper border border-ink/10 shadow-lg p-6 md:p-8 space-y-6 rounded-sm">
                <h4 className="text-sm font-mono text-ink uppercase tracking-widest flex items-center gap-2 border-b border-ink/10 pb-3 font-bold">
                  <Flame className="h-5 w-5 text-accent" />
                  {t.flavorTitle}
                </h4>

                <div className="space-y-6">
                  <div>
                    <div className="flex justify-between items-center text-xs mb-2">
                      <span className="text-ink font-bold uppercase">{t.flavorYeast}</span>
                      <span className="text-accent font-mono font-bold">85%</span>
                    </div>
                    <div className="flex gap-1 h-4">
                      {Array.from({ length: 10 }).map((_, i) => {
                        const val = i * 10;
                        const active = val < 85;
                        return (
                          <div 
                            key={i} 
                            className={`flex-1 rounded-full ${active ? 'bg-accent' : 'bg-zinc-200 dark:bg-zinc-800'}`}
                            style={{ animationDelay: `${i * 50}ms` }}
                          />
                        );
                      })}
                    </div>
                  </div>

                  <div>
                    <div className="flex justify-between items-center text-xs mb-2">
                      <span className="text-ink font-bold uppercase">{t.flavorHops}</span>
                      <span className="text-ink-secondary font-mono font-bold">60%</span>
                    </div>
                    <div className="flex gap-1 h-4">
                      {Array.from({ length: 10 }).map((_, i) => {
                        const val = i * 10;
                        const active = val < 60;
                        return (
                          <div 
                            key={i} 
                            className={`flex-1 rounded-full ${active ? 'bg-ink' : 'bg-zinc-200 dark:bg-zinc-800'}`}
                            style={{ animationDelay: `${i * 50 + 200}ms` }}
                          />
                        );
                      })}
                    </div>
                  </div>

                  <div>
                    <div className="flex justify-between items-center text-xs mb-2">
                      <span className="text-ink font-bold uppercase">{t.flavorCitrus}</span>
                      <span className="text-ink-mute font-mono font-bold">45%</span>
                    </div>
                    <div className="flex gap-1 h-4">
                      {Array.from({ length: 10 }).map((_, i) => {
                        const val = i * 10;
                        const active = val < 45;
                        return (
                          <div 
                            key={i} 
                            className={`flex-1 rounded-full ${active ? 'bg-ink-secondary' : 'bg-zinc-200 dark:bg-zinc-800'}`}
                            style={{ animationDelay: `${i * 50 + 400}ms` }}
                          />
                        );
                      })}
                    </div>
                  </div>

                </div>

                <div className="bg-accent p-4 text-sm text-on-accent font-bold font-mono rounded-sm shadow-inner transform rotate-1">
                  {lang === 'en' 
                    ? '"Very natural first-sip. Pours delicately cloudy golden-yellow. Balanced malt sweets transition into a remarkably crisp, floral citrus bite, triggering endless drinkability!"' 
                    : '"Naturtrüber Genuss auf höchstem Niveau. Ein feiner herber Abgang paart sich mit weicher Fülle und lebendiger Kohlensäure – extrem gefährlich süffig!"'}
                </div>

              </div>

            </div>
        </div>

        <div className="flex justify-center w-full my-16">
           <WheatDivider className="text-ink/30 w-full max-w-sm" flip />
        </div>

        {/* Transparent Cuckoo Brewery Section */}
        <div className="bg-texture-paper border border-ink/10 shadow-xl p-8 md:p-12 mt-16 overflow-hidden relative rounded-sm">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start relative z-10">
              <div className="lg:col-span-5 space-y-6">
                <div className="inline-flex items-center gap-2 bg-ink text-canvas px-4 py-1.5 text-xs font-bold uppercase tracking-widest rounded-sm shadow-sm">
                  <Users className="h-4 w-4" />
                  100% Transparent // Kuckucksbrauer
                </div>
                
                <h3 className="text-display-md uppercase text-ink tracking-tight leading-none font-unifraktur">
                  {lang === 'en' ? 'The Cuckoo Brewery Model' : 'Das Kuckucksbrauer-Prinzip'}
                </h3>
                
                <p className="text-body-md text-ink-secondary font-bold">
                  {lang === 'en' 
                    ? "At Atzengold, we prioritize liquid quality and regional collaboration over heavy industrial machinery. We do not own expensive steel factories. Instead, we act as 'Cuckoo Brewers' (Contract Brewing). We rent idle tank and brewing capacities during off-peak times from prestigious, generational family craft breweries located in Upper Franconia (Buttenheim and surrounding regions)."
                    : "Bei Atzengold steht das Produkt und die regionale Verbundenheit im Mittelpunkt, nicht tonnenschwere Industrieanlagen. Wir besitzen keine millionenschweren Fabriken. Stattdessen leben wir das Prinzip des Kuckucksbrauens (Contract Brewing): Wir mieten freie, ungenutzte Sudkessel und Gärtanks während Nebenzeiten bei hoch angesehenen, Generationen alten Familienbrauereien in Oberfranken (z.B. im traditionsreichen Buttenheim)."}
                </p>
                
                <div className="space-y-4 pt-6 border-t border-ink/10">
                  <h4 className="text-sm font-mono text-ink uppercase tracking-widest font-black">
                    {lang === 'en' ? 'Why Cuckoo Brewing Matters:' : 'Die handfesten Vorteile für dich & die Region:'}
                  </h4>
                  
                  <ul className="space-y-4 text-xs font-mono text-ink-secondary font-bold">
                    <li className="flex items-start gap-3">
                      <span className="text-accent text-lg">✓</span>
                      <span>
                        {lang === 'en' 
                          ? 'Empowering Independent Heritage: We financially support small, local family-owned Bavarian breweries instead of major corporate conglomerates.' 
                          : 'Erhalt der Braukultur: Wir unterstützen gezielt kleine, freie fränkische Familienbetriebe statt anonymer Braukonzerne.'}
                      </span>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="text-accent text-lg">✓</span>
                      <span>
                        {lang === 'en' 
                          ? 'Eco-Logical Resource Recycling: No heavy steel factory production means we reduced our direct CO2 setup footprint by an incredible 40%.' 
                          : 'Öko-Ressourceneffizienz: Durch die Nutzung bestehender Kessel entfällt schwerer Fabrikbau – das senkt den CO²-Footprint um über 40%.'}
                      </span>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="text-accent text-lg">✓</span>
                      <span>
                        {lang === 'en' 
                          ? 'Master-Grade Execution: Brewed with traditional double-decoction mashing under strict supervision of certified Master Brewers.' 
                          : 'Meisterhafte Qualität: Gebraut im klassischen Zweimaischverfahren unter den Augen fränkischer Braumeister.'}
                      </span>
                    </li>
                  </ul>
                </div>

                <div className="border-t border-ink/10 pt-6 flex items-center gap-4">
                  <div className="h-12 w-12 bg-ink flex items-center justify-center font-mono text-sm text-canvas font-black rounded-full shadow-md">
                    G&M
                  </div>
                  <div>
                    <p className="text-sm font-black text-ink uppercase leading-none">Gabriel & Mo</p>
                    <p className="text-xs font-mono text-ink-mute font-bold mt-1 uppercase">Founders, Atzengold</p>
                  </div>
                </div>
              </div>

              {/* Photos & Authenticity Row */}
              <div className="lg:col-span-7 grid grid-cols-1 md:grid-cols-2 gap-8">
                
                {/* Photo Card 1 */}
                <div className="bg-canvas shadow-lg p-3 hover:-translate-y-1 transition-all rounded-sm transform rotate-1">
                  <div className="relative h-56 md:h-64 mb-4 overflow-hidden rounded-sm">
                    <img 
                      src="https://images.unsplash.com/photo-1571613316887-6f8d5cbf7ef7?auto=format&fit=crop&w=800&q=80" 
                      alt="Gabriel and Mo brewing" 
                      className="w-full h-full object-cover filter grayscale contrast-125 hover:grayscale-0 transition-all duration-500"
                      referrerPolicy="no-referrer"
                    />
                    <span className="absolute bottom-3 left-3 bg-canvas/90 backdrop-blur-sm text-ink text-[10px] font-mono font-bold py-1.5 px-3 rounded-full shadow-sm flex items-center gap-1">
                      <MapPin className="h-3 w-3 text-accent" /> Buttenheim
                    </span>
                  </div>
                  
                  <div className="space-y-2 px-1 pb-2">
                    <h4 className="text-sm font-black text-ink uppercase flex items-center gap-2 font-mono">
                      <Sparkles className="h-4 w-4 text-accent" />
                      {lang === 'en' ? 'Gabriel & Master Hans' : 'Gabriel & Braumeister Hans'}
                    </h4>
                    <p className="text-xs text-ink-secondary font-bold leading-relaxed font-sans">
                      {lang === 'en'
                        ? 'Gabriel working side by side with brewery master Hans-Dieter checking warm wort parameters on the mashing deck.'
                        : 'Gabriel arbeitet Seite an Seite mit Braumeister Hans-Dieter. Gemeinsam prüfen sie die Würzequalität direkt am Sudkessel.'}
                    </p>
                  </div>
                </div>

                {/* Photo Card 2 */}
                <div className="bg-canvas shadow-lg p-3 hover:-translate-y-1 transition-all rounded-sm transform -rotate-2 mt-4 md:mt-12">
                  <div className="relative h-56 md:h-64 mb-4 overflow-hidden rounded-sm">
                    <img 
                      src="https://images.unsplash.com/photo-1559526324-4b87b5e36e44?auto=format&fit=crop&w=800&q=80" 
                      alt="Mo inspecting Kellerbier" 
                      className="w-full h-full object-cover filter grayscale contrast-125 hover:grayscale-0 transition-all duration-500"
                      referrerPolicy="no-referrer"
                    />
                    <span className="absolute bottom-3 left-3 bg-canvas/90 backdrop-blur-sm text-ink text-[10px] font-mono font-bold py-1.5 px-3 rounded-full shadow-sm flex items-center gap-1">
                      <MapPin className="h-3 w-3 text-accent" /> Vault Cellar
                    </span>
                  </div>
                  
                  <div className="space-y-2 px-1 pb-2">
                    <h4 className="text-sm font-black text-ink uppercase flex items-center gap-2 font-mono">
                      <Award className="h-4 w-4 text-accent" />
                      {lang === 'en' ? 'Mo Inspecting Tanks' : 'Mo kontrolliert die Reifung'}
                    </h4>
                    <p className="text-xs text-ink-secondary font-bold leading-relaxed font-sans">
                      {lang === 'en'
                        ? 'Mo looking after the naturally cloudy fermentation inside traditional cold cellars to preserve all organic nutrients.'
                        : 'Mo kontrolliert die Gärung im kalten Felsenkeller. So bleibt Atzengold eiskalt naturbelassen, vitaminreich und voll im Geschmack.'}
                    </p>
                  </div>
                </div>

              </div>
            </div>
        </div>

      </div>
    </section>
  );
}
