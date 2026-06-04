import React, { useState, useEffect } from 'react';
import { 
  Instagram, 
  Heart, 
  MessageCircle, 
  ExternalLink, 
  RefreshCw, 
  MapPin, 
  Loader2,
  Calendar,
  Sparkles,
  Award,
  Check
} from 'lucide-react';
import { translations } from '../constants/translations';

interface InstagramFeedProps {
  lang: 'de' | 'en' | 'de-BY';
}

interface MockPost {
  id: string;
  location: string;
  imageStyle: {
    bgGradient: string;
    glowColor: string;
  };
  visualTheme: 'fresh' | 'spaeti' | 'crew';
  date: string;
  likes: number;
  comments: number;
  captionKey: 'fresh' | 'spaeti' | 'crew';
}

const MOCK_POSTS_DATA: MockPost[] = [
  {
    id: 'post_1',
    location: 'Buttenheim, Bayern',
    imageStyle: {
      bgGradient: 'bg-amber-500',
      glowColor: 'oklch(0.769 0.165 70.1 / 0.25)'
    },
    visualTheme: 'fresh',
    date: '02. Juni 2026',
    likes: 342,
    comments: 18,
    captionKey: 'fresh'
  },
  {
    id: 'post_2',
    location: 'Berlin-Kreuzberg',
    imageStyle: {
      bgGradient: 'bg-pink-600',
      glowColor: 'oklch(0.656 0.212 354.3 / 0.2)'
    },
    visualTheme: 'spaeti',
    date: '31. Mai 2026',
    likes: 512,
    comments: 29,
    captionKey: 'spaeti'
  },
  {
    id: 'post_3',
    location: 'Wassertorplatz, Berlin',
    imageStyle: {
      bgGradient: 'bg-amber-600',
      glowColor: 'oklch(0.666 0.157 58.3 / 0.2)'
    },
    visualTheme: 'crew',
    date: '28. Mai 2026',
    likes: 419,
    comments: 22,
    captionKey: 'crew'
  }
];

const CAPTIONS = {
  de: {
    fresh: "Frisch abgefüllt und bereit für die Straße! Unser naturtrübes Kellerbier verbindet beste fränkische Brauqualität mit wildem Großstadt-Vibe. Jede Kiste trägt die Liebe der Heimat in sich. 💛🍻 #satzvonfranken #atzenkultur #kellerbier",
    spaeti: "Nachtschicht im Lieblingsspäti! Wenn das Neonlicht angeht, schmeckt das Atzengold am besten. Ab jetzt in über 40 Verkaufsstellen frisch im Kühlschrank. Wo holst du dir dein Feierabendbier? 🌆⭐ #berlinnightlife #spätivibes #atzengold",
    crew: "Beste Atzen, ehrliches Bier. Bei den ersten Sonnenstrahlen sitzen wir auf dem Bordstein und lassen die Seele baumeln. Danke für den Support an der Ecke. Ihr seid die Brand! 🙌🍺 #atzencrew #pavementculture #kellerbier"
  },
  'de-BY': {
    fresh: "Frisch abgfüllt und bereit für de Gassn! Unsa naturtrübs Kellerbier bringt fei beste fränkische Brauqualität auf'n Asphalt. Jede Kistn is voll mit Liebe der Hoamat. Probiers aus, Atze! 💛🍻 #atzengold #kellerbier",
    spaeti: "Nachtschicht im Liablings-Späti! Wenn des Neonlicht brennt, schmeckt des Atzengold am allabestn. Ab jetz in über 40 Standorte im kühlen Kastn. Schnapp kühles Nass! 🌆⭐ #späti #hoamatliebe #atzengold",
    crew: "Beste Atzn, feschs Bier. Bei dene ersten Sonnenstrahln sitzn ma alle mitnand auf der Gassn. Danke für de ganze Treie! Ihr seid de Größten! 🙌🍺 #atzen #kellerbier #freunde"
  },
  en: {
    fresh: "Freshly bottled and ready for the streets! Our naturally cloudy Kellerbier blends finest Franconian brewing excellence with raw urban vibes. Every single crate carries pure passion. 💛🍻 #atzengold #unfiltered #streetculture",
    spaeti: "Late night operations at our neighborhood Späti kiosk! When the neon signs light up, Atzengold is your ultimate companion. Now chilling in over 40 local fridges. 🌆⭐ #berlinbynight #späticulture #kellerbier",
    crew: "True friends, honest beer. Catching the first warm sunrays sitting on the pavement. Thanks for representing the corner and showing true love. You are the community! 🙌🍺 #friendship #pavementculture #unfiltered"
  }
};

export default function InstagramFeed({ lang }: InstagramFeedProps) {
  const [loading, setLoading] = useState(false);
  const [feedPosts, setFeedPosts] = useState<MockPost[]>(MOCK_POSTS_DATA);
  const [hasRefreshed, setHasRefreshed] = useState(false);
  const [activeLikeAnim, setActiveLikeAnim] = useState<string | null>(null);

  const activeT = translations[lang] || translations.de;

  const handleRefresh = () => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setHasRefreshed(true);
      const updated = feedPosts.map(post => ({
        ...post,
        likes: post.likes + Math.floor(Math.random() * 5) + 1,
        comments: post.comments + (Math.random() > 0.6 ? 1 : 0)
      }));
      setFeedPosts(updated);
    }, 900);
  };

  const handleLikeClick = (id: string, e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    
    setActiveLikeAnim(id);
    setTimeout(() => setActiveLikeAnim(null), 600);

    setFeedPosts(prev => prev.map(post => {
      if (post.id === id) {
        return {
          ...post,
          likes: post.likes + 1
        };
      }
      return post;
    }));
  };

  return (
    <section id="instagram-feed" className="py-24 bg-texture-paper text-ink relative overflow-hidden transition-all duration-300">
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{ backgroundImage: 'radial-gradient(var(--color-ink) 1px, transparent 1px)', backgroundSize: '32px 32px' }} />

      <div className="mx-auto max-w-7xl px-6 md:px-12 relative z-10">
        
        {/* Header Block Section */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16 text-center md:text-left">
          <div className="space-y-6">
            <div className="inline-flex items-center gap-2 bg-brand-light-300 px-4 py-2 rounded-full text-xs font-mono font-bold tracking-wider uppercase shadow-sm">
              <Instagram className="h-4 w-4 text-accent" />
              <span className="text-brand-dark-700">@atzengold</span>
            </div>
            
            <h2 className="text-4xl sm:text-6xl font-display font-black tracking-tight uppercase">
              {activeT.instagramTitle}
            </h2>
            
            <p className="text-sm font-sans font-bold max-w-2xl lg:max-w-xl">
              {activeT.instagramSubtitle}
            </p>
          </div>

          {/* Core action CTA blocks */}
          <div className="flex flex-col sm:flex-row items-center justify-center md:justify-end gap-4 shrink-0">
            <button
              id="refresh-feed-btn"
              onClick={handleRefresh}
              disabled={loading}
              className={`cursor-pointer flex items-center justify-center gap-2 bg-brand-light-200 hover:bg-brand-light-300 rounded-2xl px-6 py-4 text-xs font-mono font-bold uppercase transition-all duration-300 shadow-md hover:shadow-lg ${loading ? 'opacity-70 cursor-wait' : ''}`}
            >
              <RefreshCw className={`h-4 w-4 ${loading ? 'animate-spin' : ''}`} />
              <span>{loading ? (lang === 'en' ? 'RELOADING...' : 'LÄDT...') : (lang === 'en' ? 'REFRESH FEED' : 'KANAL AKTUALISIEREN')}</span>
            </button>

            <a
              href="https://www.instagram.com/atzengold/"
              target="_blank"
              rel="noreferrer"
              className="w-full sm:w-auto flex items-center justify-center gap-2 bg-brand-dark-900 text-brand-light-200 hover:bg-brand-dark-800 rounded-2xl font-display font-bold px-8 py-4 text-xs sm:text-sm tracking-wider uppercase transition-all duration-300 shadow-lg hover:shadow-xl hover:-translate-y-1"
            >
              <Instagram className="h-5 w-5 shrink-0" />
              <span>{activeT.instagramFollow}</span>
            </a>
          </div>
        </div>

        {/* Instantly beautiful, on-brand Interactive Grid display */}
        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 min-h-[420px] items-center justify-center">
            {[1, 2, 3].map((num) => (
              <div key={num} className="bg-brand-light-200 rounded-3xl p-6 h-96 flex flex-col justify-between shadow-xl animate-pulse">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-brand-light-300" />
                  <div className="space-y-3">
                    <div className="h-3 w-24 bg-brand-light-300 rounded" />
                    <div className="h-2 w-16 bg-brand-light-300 rounded" />
                  </div>
                </div>
                <div className="h-40 bg-brand-light-300 rounded-2xl w-full flex items-center justify-center">
                  <Loader2 className="h-8 w-8 text-brand-dark-600 animate-spin" />
                </div>
                <div className="space-y-3">
                  <div className="h-3 w-full bg-brand-light-300 rounded" />
                  <div className="h-3 w-3/4 bg-brand-light-300 rounded" />
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {feedPosts.map((post) => {
              const capText = CAPTIONS[lang]?.[post.captionKey] || CAPTIONS.de[post.captionKey];
              
              return (
                <div
                  key={post.id}
                  className="group relative bg-brand-light-200 rounded-3xl transition-all duration-500 flex flex-col h-full overflow-hidden shadow-xl hover:shadow-2xl hover:-translate-y-2 border border-brand-dark-900/5"
                >
                  {/* Top Creator Header Card */}
                  <div className="flex items-center justify-between p-6">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-full bg-brand-light-300 flex items-center justify-center text-sm font-display font-black shrink-0 text-brand-dark-900 shadow-sm border border-brand-dark-900/10">
                        AZ
                      </div>
                      
                      <div className="text-left">
                        <p className="text-sm font-bold tracking-wide leading-none flex items-center gap-1.5 font-sans text-brand-dark-900">
                          atzengold 
                          <span className="w-4 h-4 rounded-full bg-blue-500 text-white flex items-center justify-center shadow-sm" title="Verifiziert">
                            <Check className="h-2.5 w-2.5" />
                          </span>
                        </p>
                        <p className="text-[11px] font-bold flex items-center gap-1 mt-1.5 font-mono text-brand-dark-600">
                          <MapPin className="h-3 w-3" />
                          {post.location}
                        </p>
                      </div>
                    </div>

                    <span className="text-[10px] font-mono font-bold select-none text-brand-dark-500">
                      {post.date}
                    </span>
                  </div>

                  {/* Dynamic Branded Post Photo Canvas Frame Mock with double-tap support */}
                  <a
                    href="https://www.instagram.com/atzengold/"
                    target="_blank"
                    rel="noreferrer"
                    className="relative w-full aspect-square flex items-center justify-center overflow-hidden cursor-pointer bg-brand-light-300"
                  >
                    <div className={`absolute inset-0 ${post.imageStyle.bgGradient} opacity-90 transition-transform duration-300 group-hover:scale-105`} />
                    <div 
                      className="absolute inset-0 opacity-15" 
                      style={{ backgroundImage: 'radial-gradient(var(--color-ink) 1px, transparent 1px)', backgroundSize: '16px 16px' }}
                    />

                    {post.visualTheme === 'fresh' && (
                      <div className="relative z-10 flex flex-col items-center justify-center space-y-4 text-center p-4">
                        <div className="relative w-14 h-36 flex flex-col justify-end items-center drop-shadow-xl">
                          <div className="w-4 h-5 bg-brand-light-200 border border-brand-dark-900/10 flex items-center justify-center rounded-t-sm">
                            <div className="w-2.5 h-4 bg-accent text-[3px] py-0.5 font-bold rounded-sm">AZ</div>
                          </div>
                          <div className="w-10 h-6 bg-brand-dark-900 rounded-t-xl" />
                          <div className="relative w-12 h-24 bg-brand-light-200 rounded-b-xl border border-brand-dark-900/10 p-1 flex flex-col items-center justify-between shadow-inner">
                            <div className="w-10 h-16 bg-accent rounded-lg flex flex-col items-center justify-center text-[5px] font-bold p-1 shadow-sm">
                              <span className="text-[4px] text-brand-dark-900">ATZEN</span>
                              <span className="text-[7px] text-brand-dark-900">GOLD</span>
                            </div>
                            <span className="text-[4px] bg-brand-dark-900 text-brand-light-200 font-mono px-1.5 py-0.5 font-bold rounded-full">NATURTRÜB</span>
                          </div>
                        </div>
                        <span className="text-[8px] font-mono tracking-widest font-bold bg-brand-light-200 px-3 py-1.5 rounded-full text-brand-dark-900 select-none shadow-md">
                          SUDE 14 // HELL
                        </span>
                      </div>
                    )}

                    {post.visualTheme === 'spaeti' && (
                      <div className="relative z-10 flex flex-col items-center justify-center space-y-3 p-4 text-center">
                        <div className="bg-brand-light-200 px-5 py-3 rounded-2xl shadow-xl select-none transform -rotate-2">
                          <p className="text-[10px] font-mono font-black tracking-widest uppercase text-brand-dark-600">SPÄTKAUF</p>
                          <p className="text-lg font-display font-black tracking-tighter mt-0.5 text-accent drop-shadow-md">OPEN 24/7</p>
                        </div>
                        <div className="flex gap-1.5 justify-center mt-4">
                          <div className="w-6 h-14 bg-brand-dark-800 rounded-full rotate-[-8deg] shadow-lg" />
                          <div className="w-6 h-14 bg-accent rounded-full shadow-xl scale-105 z-10" />
                          <div className="w-6 h-14 bg-brand-dark-800 rounded-full rotate-[8deg] shadow-lg" />
                        </div>
                      </div>
                    )}

                    {post.visualTheme === 'crew' && (
                      <div className="relative z-10 flex flex-col items-center justify-center space-y-4 text-center p-4">
                        <div className="flex gap-1">
                          <div className="w-12 h-12 rounded-2xl bg-brand-light-200 text-brand-dark-900 flex items-center justify-center text-xl font-display font-black shadow-lg transform rotate-[-12deg]">
                            G
                          </div>
                          <div className="w-12 h-12 rounded-2xl bg-accent text-brand-dark-900 flex items-center justify-center text-xl font-display font-black shadow-xl transform translate-y-2 z-10">
                            M
                          </div>
                          <div className="w-12 h-12 rounded-2xl bg-brand-light-200 text-brand-dark-900 flex items-center justify-center text-xl font-display font-black shadow-lg transform rotate-[12deg] translate-y-1">
                            A
                          </div>
                        </div>
                        <div className="bg-brand-light-200 rounded-xl px-4 py-2 text-center max-w-[160px] shadow-lg transform rotate-2">
                          <p className="text-[10px] font-mono font-bold leading-tight text-brand-dark-800">{lang === 'en' ? 'Pavement Culture & Friends' : 'Bordsteinkante & Freunde'}</p>
                        </div>
                      </div>
                    )}

                    {/* Absolute Interaction Overlay */}
                    <div className="absolute inset-0 bg-brand-dark-900/60 backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-all duration-300 flex flex-col items-center justify-center space-y-4">
                      <div className="flex items-center gap-6 text-white text-sm font-bold font-mono">
                        <span className="flex items-center gap-2 transform translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                          <Heart className="h-6 w-6 text-accent fill-accent animate-pulse" />
                          {post.likes}
                        </span>
                        <span className="flex items-center gap-2 transform translate-y-2 group-hover:translate-y-0 transition-transform duration-300 delay-75">
                          <MessageCircle className="h-6 w-6 text-white fill-white/20" />
                          {post.comments}
                        </span>
                      </div>
                      
                      <span className="px-5 py-2.5 bg-brand-light-200 text-brand-dark-900 rounded-full text-xs font-bold font-mono flex items-center gap-2 transform scale-90 group-hover:scale-100 transition-all duration-300 shadow-xl hover:shadow-2xl hover:-translate-y-0.5">
                        <ExternalLink className="h-4 w-4" />
                        {activeT.instagramViewPost}
                      </span>
                    </div>

                    {/* Double-tap simulated Heart Burst feedback element */}
                    {activeLikeAnim === post.id && (
                      <div className="absolute inset-0 z-20 flex items-center justify-center bg-brand-dark-900/20 backdrop-blur-sm pointer-events-none">
                        <Heart className="h-24 w-24 animate-scaleUp text-accent fill-accent filter drop-shadow-2xl" />
                      </div>
                    )}
                  </a>

                  {/* Actions Bar layout */}
                  <div className="flex items-center justify-between p-5 border-t border-brand-dark-900/5 font-mono text-xs select-none bg-brand-light-200 relative z-10">
                    <div className="flex items-center gap-5">
                      <button
                        onClick={(e) => handleLikeClick(post.id, e)}
                        className="cursor-pointer flex items-center gap-1.5 text-brand-dark-700 hover:text-accent transition-colors group/btn"
                        title="Beitrag liken"
                      >
                        <Heart className="h-5 w-5 group-hover/btn:scale-110 active:scale-90 transition-transform duration-100 fill-transparent hover:fill-accent/20" />
                        <span className="font-bold text-sm text-brand-dark-900">{post.likes}</span>
                      </button>
                      
                      <div className="flex items-center gap-1.5 text-brand-dark-700">
                        <MessageCircle className="h-5 w-5 cursor-help" />
                        <span className="font-bold text-sm text-brand-dark-900">{post.comments}</span>
                      </div>
                    </div>

                    <a
                      href="https://www.instagram.com/atzengold/"
                      target="_blank"
                      rel="noreferrer"
                      className="text-brand-dark-500 hover:text-brand-dark-900 transition-colors flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider px-2 py-1 rounded-md hover:bg-brand-light-300"
                    >
                      <span>Share</span>
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  </div>

                  {/* Post Caption rendering block */}
                  <div className="px-5 pb-5 pt-2 flex-1 flex flex-col justify-start text-left text-sm font-sans leading-relaxed text-brand-dark-800 bg-brand-light-200">
                    <p className="line-clamp-4 select-text">
                      <strong className="mr-2 font-black text-brand-dark-900">atzengold</strong>
                      {capText}
                    </p>
                  </div>

                </div>
              );
            })}
          </div>
        )}

        {/* Dynamic visual indicator feedback indicating feed updated state */}
        {hasRefreshed && !loading && (
          <div className="mt-12 flex justify-center animate-fadeIn duration-500">
            <span className="inline-flex items-center gap-2 text-xs font-mono font-bold bg-brand-light-200 text-brand-dark-900 rounded-full px-6 py-3 shadow-md animate-peel select-none border border-brand-dark-900/5">
              <Sparkles className="h-4 w-4 animate-pulse text-accent" />
              {lang === 'en' ? 'FEED UPDATED WITH LIVE ENGAGEMENT MODEL' : 'FEED ERFOLGREICH MIT ENGAGEMENT-LIVE-MODELL AKTUALISIERT'}
            </span>
          </div>
        )}

      </div>
    </section>
  );
}
