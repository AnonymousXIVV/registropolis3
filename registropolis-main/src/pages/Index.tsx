import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import {
  ArrowRight, MessageSquare, ShoppingBag, Briefcase,
  Wrench, Home, Bus, Calendar, Menu, Star,
} from 'lucide-react';

const FEATURES = [
  { icon: MessageSquare, title: 'Instant Messaging', desc: 'End-to-end encrypted chats with everyone in your area.', section: 'messages' },
  { icon: ShoppingBag, title: 'Marketplace', desc: 'Buy and sell locally with zero hidden fees. Pure profit.', section: 'marketplace' },
  { icon: Briefcase, title: 'Jobs', desc: 'Find your next gig or hire top local talent in seconds.', section: 'jobs' },
  { icon: Wrench, title: 'Services', desc: 'Plumbers, designers, tutors. Reviewed and ready.', section: 'services' },
  { icon: Home, title: 'Real Estate', desc: 'Rent, buy, or lease spaces with high-def virtual tours.', section: 'real-estate' },
  { icon: Bus, title: 'Transport', desc: 'Rideshares and local transit schedules updated live.', section: 'transport' },
  { icon: Calendar, title: 'Events', desc: 'Underground gigs to massive festivals. Get on the list.', section: 'events' },
];

const STATS = [
  { value: '2.4M+', label: 'Active Users' },
  { value: '$890M', label: 'Marketplace Volume' },
  { value: '180K+', label: 'Jobs Posted' },
  { value: '4.9★', label: 'App Store Rating' },
];

const IMAGES = [
  'https://images.unsplash.com/photo-1542744173-8e7e53415bb0?q=80&w=1000&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=1000&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=1000&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1505373877841-8d25f7d46678?q=80&w=1000&auto=format&fit=crop',
];

export default function Index() {
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = React.useState(false);

  return (
    <div
      className="min-h-screen text-white overflow-x-hidden"
      style={{ fontFamily: "'Outfit', sans-serif", backgroundColor: '#0a0a0f' }}
    >
      <style>{`
        .font-space { font-family: 'Space Grotesk', monospace; }
        .text-gradient-db { background: linear-gradient(to right, #4f46e5, #06b6d4); -webkit-background-clip: text; -webkit-text-fill-color: transparent; background-clip: text; }
        .glow-hover-db { transition: all 0.3s ease; border: 1px solid rgba(255,255,255,0.05); }
        .glow-hover-db:hover { border-color: #06b6d4; box-shadow: 0 0 20px rgba(6,182,212,0.3); transform: translateY(-5px); }
      `}</style>

      {/* Nav */}
      <nav
        className="fixed top-0 w-full z-50 backdrop-blur-md border-b"
        style={{ backgroundColor: 'rgba(10,10,15,0.85)', borderColor: 'rgba(255,255,255,0.05)' }}
      >
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="text-2xl font-black tracking-tighter">
            BUZZER<span style={{ color: '#06b6d4' }}>.</span>
          </div>
          <div className="hidden md:flex items-center gap-8 text-sm font-medium" style={{ color: '#8b8b9d' }}>
            <button onClick={() => navigate('/dashboard')} className="hover:text-white transition-colors">Features</button>
            <button onClick={() => navigate('/dashboard')} className="hover:text-white transition-colors">Community</button>
            <button onClick={() => navigate('/dashboard')} className="hover:text-white transition-colors">Testimonials</button>
            <Button
              onClick={() => navigate('/dashboard')}
              className="text-white rounded-full px-6 py-2 h-10 font-bold border-none"
              style={{ backgroundColor: '#4f46e5' }}
            >
              Join Now
            </Button>
          </div>
          <button className="md:hidden text-white" onClick={() => setMenuOpen(o => !o)}>
            <Menu />
          </button>
        </div>
        {menuOpen && (
          <div
            className="md:hidden px-6 pb-4 flex flex-col gap-3"
            style={{ backgroundColor: '#0a0a0f' }}
          >
            <button onClick={() => { navigate('/dashboard'); setMenuOpen(false); }} className="text-left py-2 text-white font-medium">Features</button>
            <button onClick={() => { navigate('/dashboard'); setMenuOpen(false); }} className="text-left py-2 text-white font-medium">Community</button>
            <Button
              onClick={() => { navigate('/dashboard'); setMenuOpen(false); }}
              className="text-white rounded-full font-bold border-none w-full"
              style={{ backgroundColor: '#4f46e5' }}
            >
              Join Now
            </Button>
          </div>
        )}
      </nav>

      {/* Hero */}
      <section className="pt-40 pb-20 px-6 relative">
        <div
          className="absolute rounded-full -z-10"
          style={{ top: '25%', left: '25%', width: '24rem', height: '24rem', background: 'rgba(79,70,229,0.2)', filter: 'blur(120px)', mixBlendMode: 'screen' }}
        />
        <div
          className="absolute rounded-full -z-10"
          style={{ bottom: '25%', right: '25%', width: '24rem', height: '24rem', background: 'rgba(6,182,212,0.2)', filter: 'blur(120px)', mixBlendMode: 'screen' }}
        />
        <div className="max-w-5xl mx-auto text-center">
          <motion.h1
            initial={{ opacity: 0, y: 32 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="font-black leading-[1.1] tracking-tight mb-8"
            style={{ fontSize: 'clamp(3rem, 10vw, 6rem)' }}
          >
            OWN YOUR<br />
            <span className="text-gradient-db">COMMUNITY.</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="text-xl md:text-2xl max-w-2xl mx-auto mb-12 font-light"
            style={{ color: '#8b8b9d' }}
          >
            Connect with local jobs, epic marketplace deals, services, real estate, transport, and events—all in one high-voltage platform.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.28 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <Button
              onClick={() => navigate('/dashboard')}
              className="text-lg font-bold px-8 h-14 rounded-full w-full sm:w-auto border-none"
              style={{ backgroundColor: '#06b6d4', color: '#0a0a0f' }}
            >
              Get Started Free
            </Button>
            <Button
              variant="outline"
              onClick={() => navigate('/dashboard')}
              className="text-white text-lg font-bold px-8 h-14 rounded-full w-full sm:w-auto bg-transparent"
              style={{ borderColor: 'rgba(255,255,255,0.15)' }}
            >
              Explore Features
            </Button>
          </motion.div>
        </div>
      </section>

      {/* Image Strip */}
      <section
        className="py-10 border-y"
        style={{ borderColor: 'rgba(255,255,255,0.05)', backgroundColor: 'rgba(18,18,26,0.5)' }}
      >
        <div className="flex overflow-hidden gap-4 px-4 h-64 md:h-80">
          {IMAGES.map((src, i) => (
            <div key={i} className="flex-1 min-w-[250px] relative rounded-2xl overflow-hidden group">
              <div
                className="absolute inset-0 z-10 transition-colors duration-300"
                style={{ backgroundColor: 'rgba(10,10,15,0.4)' }}
              />
              <img src={src} alt="Community" className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500" />
            </div>
          ))}
        </div>
      </section>

      {/* Stats */}
      <section className="py-20 border-b" style={{ borderColor: 'rgba(255,255,255,0.05)' }}>
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-12 text-center">
          {STATS.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.08 * i }}
            >
              <div className="text-4xl md:text-5xl font-bold mb-2 font-space">{stat.value}</div>
              <div className="text-sm font-bold uppercase tracking-widest" style={{ color: '#8b8b9d' }}>{stat.label}</div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-32 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="mb-20 text-center">
            <h2 className="text-4xl md:text-6xl font-black mb-6">EVERYTHING YOU NEED.</h2>
            <p className="text-xl" style={{ color: '#8b8b9d' }}>Seven power-ups for your local life.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {FEATURES.map((feat, i) => {
              const Icon = feat.icon;
              return (
                <motion.div
                  key={feat.section}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.06 * i }}
                  onClick={() => navigate(`/dashboard/${feat.section}`)}
                  className={`p-10 rounded-3xl glow-hover-db cursor-pointer ${i === 6 ? 'lg:col-span-3 lg:w-1/3 lg:mx-auto' : ''}`}
                  style={{ backgroundColor: '#12121a' }}
                >
                  <div
                    className="w-14 h-14 rounded-2xl flex items-center justify-center mb-6"
                    style={{ backgroundColor: '#1e1e2d', color: '#06b6d4' }}
                  >
                    <Icon size={28} strokeWidth={2.5} />
                  </div>
                  <h3 className="text-2xl font-bold mb-4">{feat.title}</h3>
                  <p className="leading-relaxed" style={{ color: '#8b8b9d' }}>{feat.desc}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Testimonial */}
      <section className="py-32 px-6" style={{ backgroundColor: '#12121a' }}>
        <div className="max-w-4xl mx-auto text-center">
          <div className="flex justify-center mb-8 gap-2" style={{ color: '#06b6d4' }}>
            {[...Array(5)].map((_, i) => <Star key={i} fill="currentColor" size={22} />)}
          </div>
          <blockquote className="text-3xl md:text-5xl font-medium leading-tight mb-12">
            "Buzzer didn't just help me find an apartment and a job—it plugged me directly into the city's pulse. This is how the internet should feel."
          </blockquote>
          <div className="flex items-center justify-center gap-4">
            <div
              className="w-16 h-16 rounded-full overflow-hidden border-2"
              style={{ borderColor: '#4f46e5' }}
            >
              <img
                src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=200&auto=format&fit=crop"
                alt="Elena R."
                className="w-full h-full object-cover"
              />
            </div>
            <div className="text-left">
              <div className="font-bold text-xl">Elena R.</div>
              <div style={{ color: '#8b8b9d' }}>Digital Nomad</div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-32 px-6 relative overflow-hidden" style={{ backgroundColor: '#0a0a0f' }}>
        <div
          className="absolute rounded-full"
          style={{
            top: '50%', left: '50%', transform: 'translate(-50%,-50%)',
            width: '100%', maxWidth: '48rem', height: '500px',
            background: 'rgba(79,70,229,0.3)', filter: 'blur(150px)', zIndex: 0,
          }}
        />
        <div className="max-w-4xl mx-auto text-center relative" style={{ zIndex: 1 }}>
          <h2
            className="font-black mb-8"
            style={{ fontSize: 'clamp(2.5rem, 8vw, 4.5rem)', lineHeight: 1.1 }}
          >
            READY TO RULE<br />YOUR CITY?
          </h2>
          <p className="text-xl mb-12" style={{ color: '#8b8b9d' }}>
            Join millions of users who are already tapped in.
          </p>
          <Button
            onClick={() => navigate('/dashboard')}
            className="text-white text-xl font-bold px-12 h-16 rounded-full w-full sm:w-auto border-none"
            style={{
              backgroundColor: '#4f46e5',
              boxShadow: '0 0 40px rgba(79,70,229,0.5)',
            }}
          >
            Create Free Account <ArrowRight className="ml-2" />
          </Button>
        </div>
      </section>

      {/* Footer */}
      <footer
        className="py-12 px-6 border-t"
        style={{ backgroundColor: '#0a0a0f', borderColor: 'rgba(255,255,255,0.05)' }}
      >
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="text-2xl font-black tracking-tighter">
            BUZZER<span style={{ color: '#06b6d4' }}>.</span>
          </div>
          <div className="flex gap-6 text-sm font-medium" style={{ color: '#8b8b9d' }}>
            <a href="#" className="hover:text-white transition-colors">Terms</a>
            <a href="#" className="hover:text-white transition-colors">Privacy</a>
            <a href="#" className="hover:text-white transition-colors">Contact</a>
          </div>
          <div className="text-sm" style={{ color: '#8b8b9d' }}>
            © {new Date().getFullYear()} Buzzer Inc. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}
