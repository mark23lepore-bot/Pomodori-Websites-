import React, { useState } from 'react';
import { TomatoIcon, TomatoSlice } from './components/TomatoIcon';
import Oracle from './components/Oracle';
import { Marquee } from './components/Marquee';
import { ArtistForm } from './components/ArtistForm';
import { CultureType, ManifestoItem } from './types';
import { Music, Globe, Heart, Utensils, MapPin, Calendar, Users, ArrowDown, ArrowUpRight } from 'lucide-react';

const MANIFESTO: ManifestoItem[] = [
  {
    country: "NETHERLANDS",
    title: "The Protest Icon",
    description: "The people's voice. Everyday fruit turned protest icon. Simple. Honest. Loud.",
    color: "bg-pomodoro-red",
    textColor: "text-white"
  },
  {
    country: "SPAIN",
    title: "Joyful Rebellion",
    description: "Pure chaos. La Tomatina. Breaking rules together and loving the mess.",
    color: "bg-pomodoro-blue",
    textColor: "text-white"
  },
  {
    country: "ITALY",
    title: "Cultural Heartbeat",
    description: "The center of the table. Heritage of the Brigate Rosse. Simple things done with love.",
    color: "bg-pomodoro-green",
    textColor: "text-white"
  },
  {
    country: "GREECE",
    title: "Seaside Simplicity",
    description: "Slow living. Salads. Sunshine. A symbol of freshness and community.",
    color: "bg-pomodoro-offwhite",
    textColor: "text-pomodoro-blue"
  },
  {
    country: "MEXICO",
    title: "Burst of Color",
    description: "Street-market energy. Boldness. Spice. Life lived loudly.",
    color: "bg-pomodoro-cream",
    textColor: "text-pomodoro-red"
  }
];

function App() {
  const [activeTab, setActiveTab] = useState<CultureType>(CultureType.NETHERLANDS);

  return (
    <div className="min-h-screen bg-pomodoro-blue font-sans overflow-x-hidden selection:bg-pomodoro-green selection:text-white">
      
      {/* Sticky Header / Ticket Bar */}
      <nav className="fixed top-0 left-0 right-0 z-50 flex justify-between items-center px-4 py-3 bg-pomodoro-blue/90 backdrop-blur border-b-2 border-white mix-blend-hard-light">
         <div className="font-black text-xl tracking-tighter">POMODORI</div>
         <button className="bg-pomodoro-red text-white px-4 py-1 font-mono text-sm border border-white hover:bg-white hover:text-pomodoro-red transition-colors">
            GET TICKETS
         </button>
      </nav>

      {/* HERO SECTION */}
      <section className="relative h-screen flex flex-col justify-center items-center overflow-hidden border-b-4 border-white">
        {/* Checkered Background */}
        <div className="absolute inset-0 checkered-bg opacity-30 animate-pulse"></div>
        
        {/* Floating Abstract Elements */}
        <div className="absolute top-1/4 left-10 md:left-20 animate-spin-slow">
            <TomatoSlice className="w-32 h-32 md:w-48 md:h-48 text-pomodoro-red" />
        </div>
        <div className="absolute bottom-1/4 right-10 md:right-20">
            <TomatoIcon className="w-24 h-24 md:w-40 md:h-40 text-pomodoro-green rotate-12" />
        </div>

        <div className="z-10 relative text-center">
          <div className="bg-pomodoro-red text-white text-xs md:text-sm font-mono inline-block px-2 py-1 mb-4 border border-white rotate-3">
             EST. 2025 // NOORDSPACE
          </div>
          <h1 className="text-8xl md:text-[12rem] font-black text-white leading-[0.8] tracking-tighter mix-blend-overlay">
            POMO<br/>DORI
          </h1>
          <div className="mt-8 flex justify-center">
             <div className="bg-white text-pomodoro-blue font-serif italic text-xl md:text-3xl px-6 py-3 border-4 border-pomodoro-blue shadow-[8px_8px_0px_rgba(255,255,255,0.3)] transform -rotate-2 hover:rotate-0 transition-transform cursor-crosshair">
                'indesiderato immacolato intrepido'
             </div>
          </div>
        </div>

        <div className="absolute bottom-0 w-full">
            <Marquee text="ONGEWENST ONBEVLEKT ONVERSCHROKKEN" className="bg-pomodoro-red text-white border-t-4 border-white" />
        </div>
      </section>

      {/* MANIFESTO / PHILOSOPHY */}
      <section className="relative z-20 bg-pomodoro-offwhite text-pomodoro-dark">
        <div className="grid grid-cols-1 lg:grid-cols-2">
            {/* Left: Sticky Title */}
            <div className="p-8 md:p-16 border-b-4 lg:border-b-0 lg:border-r-4 border-pomodoro-dark bg-pomodoro-cream sticky top-0 h-fit lg:h-screen flex flex-col justify-between">
                <div>
                    <h2 className="text-6xl md:text-8xl font-black uppercase leading-none mb-8">
                        The <br/><span className="text-pomodoro-red outline-text">Spirit</span>
                    </h2>
                    <p className="text-xl md:text-2xl font-serif font-bold leading-tight">
                        We celebrate the tomato as a symbol of rebellion, collectivity, and nourishment.
                    </p>
                </div>
                <div className="hidden lg:block mt-12">
                   <ArrowDown className="w-16 h-16 animate-bounce text-pomodoro-red" />
                </div>
            </div>

            {/* Right: Scrollable Content */}
            <div className="flex flex-col">
                {MANIFESTO.map((item, idx) => (
                    <div key={idx} className={`min-h-[50vh] p-8 md:p-16 flex flex-col justify-center border-b-4 border-pomodoro-dark ${item.color} ${item.textColor} group relative overflow-hidden`}>
                        <div className="absolute right-0 top-0 p-4 opacity-20 group-hover:opacity-100 transition-opacity">
                            <h4 className="text-9xl font-black rotate-90 origin-top-right">{item.country}</h4>
                        </div>
                        <h3 className="text-4xl md:text-6xl font-black mb-6 uppercase z-10">{item.title}</h3>
                        <p className="text-lg md:text-2xl font-serif z-10 max-w-md">{item.description}</p>
                    </div>
                ))}
            </div>
        </div>
      </section>

      {/* VISION & EVENT DETAILS */}
      <section className="bg-pomodoro-dark text-pomodoro-offwhite py-20 px-4 border-b-4 border-white">
         <Marquee text="MUSIC ART FOOD CHAOS" direction="right" className="bg-transparent text-pomodoro-offwhite opacity-20 mb-12" />
         
         <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
             <div className="border-2 border-pomodoro-offwhite p-6 hover:bg-pomodoro-red hover:border-pomodoro-red transition-colors group">
                <Music className="w-12 h-12 mb-4 text-pomodoro-red group-hover:text-white" />
                <h3 className="text-2xl font-bold font-mono uppercase mb-2">Sound</h3>
                <p className="text-sm opacity-80">Reggaeton, Bootyshake, Brazilian Funk. No boundaries. Just rhythm.</p>
             </div>
             <div className="border-2 border-pomodoro-offwhite p-6 hover:bg-pomodoro-green hover:border-pomodoro-green transition-colors group">
                <Utensils className="w-12 h-12 mb-4 text-pomodoro-green group-hover:text-white" />
                <h3 className="text-2xl font-bold font-mono uppercase mb-2">Taste</h3>
                <p className="text-sm opacity-80">Tapas. Aperitivo. The communal table where strangers become family.</p>
             </div>
             <div className="border-2 border-pomodoro-offwhite p-6 hover:bg-pomodoro-blue hover:border-pomodoro-blue transition-colors group">
                <Heart className="w-12 h-12 mb-4 text-pomodoro-blue group-hover:text-white" />
                <h3 className="text-2xl font-bold font-mono uppercase mb-2">Safe Space</h3>
                <p className="text-sm opacity-80">Noordspace. Raw, eccentric, and open. Come as you are.</p>
             </div>
         </div>
      </section>

      {/* OPEN CALL SECTION (New) */}
      <section className="py-24 px-4 bg-pomodoro-blue relative overflow-hidden">
        {/* Background Texture */}
        <div className="absolute inset-0 opacity-10 pointer-events-none" style={{ backgroundImage: 'radial-gradient(circle, #ffffff 1px, transparent 1px)', backgroundSize: '20px 20px' }}></div>
        
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row gap-16 items-start">
            <div className="flex-1 sticky top-24">
                <div className="inline-block bg-white text-pomodoro-blue font-black px-4 py-1 text-sm mb-4 rotate-2">
                    EMERGENT ARTISTS WANTED
                </div>
                <h2 className="text-6xl md:text-8xl font-black text-white mb-6 leading-none">
                    MAKE <br/> NOISE.
                </h2>
                <p className="text-xl text-pomodoro-offwhite font-serif mb-8 max-w-md">
                    We are looking for the raw, the unpolished, and the bold. Noordspace is a canvas for experimentation.
                    <br/><br/>
                    Are you a musician, visual artist, performer, or culinary wizard?
                </p>
                <div className="flex gap-4">
                    <ArrowUpRight className="w-12 h-12 text-pomodoro-red" />
                    <TomatoIcon className="w-12 h-12 text-white animate-bounce" />
                </div>
            </div>

            <div className="flex-1 w-full">
                <ArtistForm />
            </div>
        </div>
      </section>

      {/* ORACLE SECTION */}
      <section className="py-20 bg-pomodoro-cream border-y-8 border-pomodoro-red">
          <div className="max-w-4xl mx-auto px-4 text-center">
              <h2 className="text-3xl md:text-5xl font-black text-pomodoro-red mb-8 uppercase">
                  Consult The Oracle
              </h2>
              <p className="font-mono text-sm mb-8">Ask the tomato about the future, the venue, or the vibe.</p>
              <Oracle />
          </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-black text-white py-12 px-6">
          <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-end gap-8">
              <div>
                  <h1 className="text-[15vw] md:text-[8rem] font-black leading-none text-pomodoro-red mix-blend-difference">
                      NOORD
                  </h1>
                  <h1 className="text-[15vw] md:text-[8rem] font-black leading-none text-white opacity-50">
                      SPACE
                  </h1>
              </div>
              
              <div className="text-right space-y-2 font-mono text-sm md:text-base">
                  <p className="flex items-center justify-end gap-2"><MapPin size={16}/> Amsterdam, NL</p>
                  <p className="flex items-center justify-end gap-2"><Calendar size={16}/> May / June 2025</p>
                  <p className="text-pomodoro-red mt-4">© POMODORI COLLECTIVE</p>
              </div>
          </div>
      </footer>

    </div>
  );
}

export default App;