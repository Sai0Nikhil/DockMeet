import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Anchor, 
  MapPin, 
  Users, 
  Zap, 
  Calendar, 
  MessageSquare, 
  Shield, 
  Star, 
  ArrowRight,
  Coffee,
  Film,
  ShoppingBag,
  Mountain,
  Music,
  Heart,
  Search,
  CheckCircle2,
  Palette
} from 'lucide-react';

const COLORS = [
  { name: 'orange', hex: '#F27D26', rgb: '242, 125, 38' },
  { name: 'green', hex: '#4CAF50', rgb: '76, 175, 80' },
  { name: 'purple', hex: '#673AB7', rgb: '103, 58, 183' },
  { name: 'blue', hex: '#2196F3', rgb: '33, 150, 243' },
  { name: 'yellow', hex: '#FFEB3B', rgb: '255, 235, 59' },
  { name: 'grey', hex: '#9E9E9E', rgb: '158, 158, 158' },
  { name: 'black', hex: '#000000', rgb: '0, 0, 0' },
];

const TribeBadge = ({ color, label, description, icon: Icon }: { color: string, label: string, description: string, icon: any }) => (
  <motion.div 
    whileHover={{ y: -5 }}
    className="flex flex-col items-center p-6 bg-white rounded-2xl shadow-sm border border-slate-100 text-center"
  >
    <div className={`w-12 h-12 rounded-full flex items-center justify-center mb-4 text-white`} style={{ backgroundColor: color }}>
      <Icon size={24} />
    </div>
    <h3 className="font-serif text-lg font-bold mb-1">{label}</h3>
    <p className="text-xs text-slate-500">{description}</p>
  </motion.div>
);

export default function App() {
  const [activeColor, setActiveColor] = useState(COLORS[0]);
  const [isPaletteOpen, setIsPaletteOpen] = useState(false);

  useEffect(() => {
    document.documentElement.style.setProperty('--accent-color', activeColor.hex);
    document.documentElement.style.setProperty('--accent-rgb', activeColor.rgb);
  }, [activeColor]);

  return (
    <div className="min-h-screen chromatic-gradient selection:bg-accent/30">
      {/* Color Toggle Widget */}
      <div className="fixed bottom-8 right-8 z-[100]">
        <div className="relative flex flex-col items-end gap-3">
          <AnimatePresence>
            {isPaletteOpen && (
              <motion.div 
                initial={{ opacity: 0, scale: 0.8, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.8, y: 20 }}
                className="bg-white p-3 rounded-2xl shadow-2xl border border-slate-200 flex flex-col gap-2"
              >
                {COLORS.map((color) => (
                  <button
                    key={color.name}
                    onClick={() => {
                      setActiveColor(color);
                      setIsPaletteOpen(false);
                    }}
                    className={`w-10 h-10 rounded-full border-2 transition-all ${activeColor.name === color.name ? 'border-slate-900 scale-110' : 'border-transparent hover:scale-105'}`}
                    style={{ backgroundColor: color.hex }}
                    title={color.name}
                  />
                ))}
              </motion.div>
            )}
          </AnimatePresence>
          <button 
            onClick={() => setIsPaletteOpen(!isPaletteOpen)}
            className="w-14 h-14 bg-white rounded-full shadow-xl border border-slate-200 flex items-center justify-center text-slate-700 hover:text-accent transition-colors"
          >
            <Palette size={24} />
          </button>
        </div>
      </div>

      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 bg-white/70 backdrop-blur-md border-b border-slate-200/50">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Anchor className="text-accent" size={32} />
            <span className="text-2xl font-serif font-black tracking-tight">DockMeet</span>
          </div>
          <div className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-600">
            <a href="#how-it-works" className="hover:text-accent transition-colors">How it Works</a>
            <a href="#tribes" className="hover:text-accent transition-colors">Tribes</a>
            <a href="#founders" className="hover:text-accent transition-colors">Founders</a>
            <button className="bg-slate-900 text-white px-6 py-2.5 rounded-full hover:bg-slate-800 transition-all shadow-lg shadow-slate-200">
              Download App
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-40 pb-24 px-6">
        <div className="max-w-5xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <p className="text-xl md:text-2xl text-slate-600 mb-12 max-w-2xl mx-auto font-light leading-relaxed">
              Finding companions for activities, events & daily life shouldn't be hard. 
              Spontaneous meetups, anchored by shared vibes.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <button className="w-full sm:w-auto bg-accent text-white px-10 py-4 rounded-full text-lg font-bold hover:scale-105 transition-transform shadow-xl shadow-accent/20 flex items-center justify-center gap-2">
                be the one to try <ArrowRight size={20} />
              </button>
              <button className="w-full sm:w-auto bg-white text-slate-900 border border-slate-200 px-10 py-4 rounded-full text-lg font-bold hover:bg-slate-50 transition-colors">
                Explore Nearby
              </button>
            </div>
          </motion.div>

          {/* Floating Icons Decoration */}
          <div className="mt-20 relative h-40 hidden md:block">
            <motion.div animate={{ y: [0, -10, 0] }} transition={{ repeat: Infinity, duration: 3 }} className="absolute left-[10%] top-0 p-4 bg-white rounded-2xl shadow-lg border border-slate-100 flex items-center gap-3">
              <Coffee className="text-accent" /> <span className="text-sm font-medium">Coffee Meet</span>
            </motion.div>
            <motion.div animate={{ y: [0, 10, 0] }} transition={{ repeat: Infinity, duration: 4 }} className="absolute right-[15%] top-10 p-4 bg-white rounded-2xl shadow-lg border border-slate-100 flex items-center gap-3">
              <Film className="text-dock-violet" /> <span className="text-sm font-medium">Movie Night</span>
            </motion.div>
            <motion.div animate={{ y: [0, -15, 0] }} transition={{ repeat: Infinity, duration: 5 }} className="absolute left-[45%] bottom-0 p-4 bg-white rounded-2xl shadow-lg border border-slate-100 flex items-center gap-3">
              <Mountain className="text-dock-green" /> <span className="text-sm font-medium">Trekking Crew</span>
            </motion.div>
          </div>
        </div>
      </section>

      {/* The Urban Challenge Section */}
      <section className="py-24 bg-white/50 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div>
              <span className="text-accent font-bold tracking-widest uppercase text-sm mb-4 block">The Challenge</span>
              <h2 className="text-4xl md:text-5xl font-serif font-black mb-6 leading-tight">Crowded yet lonely.</h2>
              <p className="text-lg text-slate-600 mb-8 leading-relaxed">
                Existing social apps focus on long-term commitments or passive scrolling. 
                They don't solve the immediate need for a companion when you want to go for a walk, 
                watch a movie, or grab a coffee <span className="italic">right now</span>.
              </p>
              <div className="space-y-4">
                <div className="flex items-start gap-4">
                  <div className="w-6 h-6 rounded-full bg-red-100 flex items-center justify-center mt-1">
                    <div className="w-2 h-2 rounded-full bg-red-500" />
                  </div>
                  <p className="text-slate-700 font-medium">High friction for spontaneous plans</p>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-6 h-6 rounded-full bg-red-100 flex items-center justify-center mt-1">
                    <div className="w-2 h-2 rounded-full bg-red-500" />
                  </div>
                  <p className="text-slate-700 font-medium">Algorithmic noise over genuine connection</p>
                </div>
              </div>
            </div>
            <div className="bg-slate-900 rounded-[3rem] p-12 text-white relative overflow-hidden">
              <div className="absolute top-0 right-0 w-64 h-64 bg-accent/20 blur-3xl rounded-full -mr-32 -mt-32" />
              <span className="text-accent font-bold tracking-widest uppercase text-sm mb-4 block">The Solution</span>
              <h2 className="text-3xl font-serif font-bold mb-6">The Moat of Immediacy</h2>
              <p className="text-slate-300 mb-8 leading-relaxed">
                DockMeet owns the 60-minute "who is free right now" window. 
                Real-time, location-locked, and vibe-checked.
              </p>
              <ul className="space-y-6">
                <li className="flex items-center gap-4">
                  <Zap className="text-accent" />
                  <span>Friction-free activity matching</span>
                </li>
                <li className="flex items-center gap-4">
                  <Calendar className="text-dock-green" />
                  <span>Time-boxed companionship</span>
                </li>
                <li className="flex items-center gap-4">
                  <Users className="text-dock-violet" />
                  <span>Decide crew size & vibe in seconds</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Core Features */}
      <section id="how-it-works" className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-serif font-black mb-4">Small Docks vs Group Docks</h2>
            <p className="text-slate-500 text-lg">Intimate connections or large-scale impact. You choose.</p>
          </div>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-white p-10 rounded-[2.5rem] border border-slate-100 shadow-sm">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-12 h-12 rounded-full bg-accent/10 flex items-center justify-center text-accent">
                  <Users size={24} />
                </div>
                <h3 className="text-2xl font-bold">Small Docks</h3>
              </div>
              <p className="text-slate-600 mb-8">Perfect for coffee, cinema, or mall walks. Caps at 4-5 mates for intimate conversations.</p>
              <div className="space-y-4">
                <div className="flex items-center gap-3 text-sm text-slate-500">
                  <CheckCircle2 size={16} className="text-dock-green" /> Vetted profiles & private chats
                </div>
                <div className="flex items-center gap-3 text-sm text-slate-500">
                  <CheckCircle2 size={16} className="text-dock-green" /> Post-meet private gallery
                </div>
              </div>
            </div>
            <div className="bg-white p-10 rounded-[2.5rem] border border-slate-100 shadow-sm">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-12 h-12 rounded-full bg-dock-violet/10 flex items-center justify-center text-dock-violet">
                  <Zap size={24} />
                </div>
                <h3 className="text-2xl font-bold">Group Docks</h3>
              </div>
              <p className="text-slate-600 mb-8">Supports 50+ participants for marathons, clean-ups, rallies, or massive parties.</p>
              <div className="space-y-4">
                <div className="flex items-center gap-3 text-sm text-slate-500">
                  <CheckCircle2 size={16} className="text-dock-green" /> Live headcount & dynamic tracking
                </div>
                <div className="flex items-center gap-3 text-sm text-slate-500">
                  <CheckCircle2 size={16} className="text-dock-green" /> Real-time collective photo streams
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Tribes Section */}
      <section id="tribes" className="py-24 bg-slate-900 text-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 relative">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-dock-violet/10 blur-[120px] rounded-full pointer-events-none" />
          
          <div className="text-center mb-20">
            <h2 className="text-4xl md:text-6xl font-serif font-black mb-6">Your Personality Badge</h2>
            <p className="text-slate-400 text-xl max-w-2xl mx-auto">
              On signup, select your permanent colour identity. 
              It filters your searches and seeds your community channels.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
            <TribeBadge color="#F27D26" label="Orange" description="Thrill-Seeker" icon={Zap} />
            <TribeBadge color="#4CAF50" label="Green" description="Eco-Warrior" icon={Mountain} />
            <TribeBadge color="#9C27B0" label="Violet" description="Creative Soul" icon={Music} />
            <TribeBadge color="#673AB7" label="Purple" description="Luxury & Style" icon={Star} />
            <TribeBadge color="#FFEB3B" label="Yellow" description="Upbeat & Sunny" icon={Zap} />
            <TribeBadge color="#9E9E9E" label="Grey" description="Calm & Collected" icon={Anchor} />
          </div>

          <div className="mt-24 text-center">
            <div className="inline-flex items-center gap-2 px-6 py-3 bg-white/5 border border-white/10 rounded-full text-sm font-medium text-slate-300">
              <Heart className="text-accent" size={16} /> 
              Anchored by Chromatic Ethos
            </div>
          </div>
        </div>
      </section>

      {/* How it Works - Visual Steps */}
      <section className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <h2 className="text-4xl md:text-5xl font-serif font-black mb-4">How It Works</h2>
            <p className="text-slate-500 text-lg">From discovery to connection in 4 simple steps.</p>
          </div>
          
          <div className="grid md:grid-cols-4 gap-12 relative">
            {/* Connector Line */}
            <div className="hidden md:block absolute top-12 left-0 w-full h-0.5 bg-slate-200 -z-10" />
            
            {[
              { step: "01", title: "Tap Create", desc: "Choose activity size and invite method.", icon: Zap },
              { step: "02", title: "Add Details", desc: "Set the where, when, and personality vibe.", icon: MapPin },
              { step: "03", title: "Refine", desc: "Add catchy details and essential info.", icon: Search },
              { step: "04", title: "Post & Share", desc: "Instant boost and easy external sharing.", icon: ArrowRight }
            ].map((item, idx) => (
              <div key={idx} className="text-center">
                <div className="w-24 h-24 rounded-full bg-white border-4 border-slate-50 shadow-xl flex items-center justify-center mx-auto mb-6 text-accent">
                  <item.icon size={32} />
                </div>
                <span className="text-xs font-bold text-accent uppercase tracking-widest mb-2 block">Step {item.step}</span>
                <h3 className="text-xl font-bold mb-3">{item.title}</h3>
                <p className="text-slate-500 text-sm leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Founder Information Section */}
      <section id="founders" className="py-24 bg-slate-50 border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-serif font-black mb-4">Meet the Founders</h2>
            <p className="text-slate-500 text-lg">The visionaries behind the Chromatic Ethos.</p>
          </div>
          
          <div className="grid md:grid-cols-2 gap-12 max-w-4xl mx-auto">
            <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100 flex flex-col items-center text-center">
              <div className="w-32 h-32 rounded-full bg-slate-200 mb-6 overflow-hidden">
                <img src="https://picsum.photos/seed/founder1/200/200" alt="Founder" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
              </div>
              <h3 className="text-2xl font-bold mb-1">Mekal Rishi vardhan</h3>
              <p className="text-accent font-medium mb-4">IIT Madras Alumni</p>
              <p className="text-slate-600 text-sm leading-relaxed">
                Passionate about solving urban loneliness through technology. 
                Leading the product vision and community growth at DockMeet.
              </p>
            </div>
            <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100 flex flex-col items-center text-center">
              <div className="w-32 h-32 rounded-full bg-slate-200 mb-6 overflow-hidden">
                <img src="https://picsum.photos/seed/founder2/200/200" alt="Founder" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
              </div>
              // <h3 className="text-2xl font-bold mb-1">Founder Name</h3>
              // <p className="text-accent font-medium mb-4">IIT Madras Alumni</p>
              // <p className="text-slate-600 text-sm leading-relaxed">
              //   Expert in scalable systems and real-time communication. 
              //   Building the robust infrastructure that powers thousands of Docks.
              </p>
            </div>
          </div>

          <div className="mt-20 p-10 bg-white rounded-[3rem] border border-slate-200 text-center max-w-3xl mx-auto">
            <p>
              We are on a mission to transform solitary plans into shared stories.
            </p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 bg-white border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="flex items-center gap-2">
            <Anchor className="text-accent" size={24} />
            <span className="text-xl font-serif font-black tracking-tight">DockMeet</span>
          </div>
          <div className="flex items-center gap-8 text-sm text-slate-500">
            <a href="#" className="hover:text-accent transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-accent transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-accent transition-colors">Contact Us</a>
          </div>
          <p className="text-sm text-slate-400">
            © 2024 DockMeet. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}
