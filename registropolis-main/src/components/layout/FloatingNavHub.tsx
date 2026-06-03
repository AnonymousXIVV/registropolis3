import React, { useState, useEffect, useRef } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import {
  LayoutGrid, X, MessageCircle, ShoppingBag, Briefcase,
  Wrench, Building2, Truck, Calendar, Shield, Settings, LogOut, User,
} from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';
import { useAuth } from '@/context/AuthContext';

const NAV_ITEMS = [
  { label: 'Messages',    icon: MessageCircle, href: '/dashboard/messages',    badge: '5' },
  { label: 'Marketplace', icon: ShoppingBag,   href: '/dashboard/marketplace' },
  { label: 'Jobs',        icon: Briefcase,     href: '/dashboard/jobs' },
  { label: 'Services',    icon: Wrench,        href: '/dashboard/services' },
  { label: 'Real Estate', icon: Building2,     href: '/dashboard/real-estate' },
  { label: 'Transport',   icon: Truck,         href: '/dashboard/transport' },
  { label: 'Events',      icon: Calendar,      href: '/dashboard/events' },
];

const FloatingNavHub: React.FC = () => {
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();
  const { user, isAdmin, signOut } = useAuth();
  const hubRef = useRef<HTMLDivElement>(null);

  const activeHref = location.pathname;

  const items = [
    ...NAV_ITEMS,
    ...(isAdmin ? [{ label: 'Admin', icon: Shield, href: '/admin' }] : []),
  ];

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setOpen(false); };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, []);

  const handleNav = (href: string) => {
    navigate(href);
    setOpen(false);
  };

  const initials = user?.name
    ? user.name.split(' ').map((n: string) => n[0]).join('').slice(0, 2).toUpperCase()
    : user?.email?.[0]?.toUpperCase() ?? '?';

  return (
    <>
      {/* Backdrop */}
      {open && (
        <div
          className="fixed inset-0 z-40"
          style={{ background: 'rgba(0,0,0,0.45)', backdropFilter: 'blur(4px)' }}
          onClick={() => setOpen(false)}
        />
      )}

      {/* Hub panel */}
      <div
        ref={hubRef}
        className={cn(
          'fixed bottom-24 right-6 z-50 w-72 rounded-2xl overflow-hidden',
          'transition-all duration-200 origin-bottom-right',
          open
            ? 'opacity-100 scale-100 translate-y-0 pointer-events-auto'
            : 'opacity-0 scale-95 translate-y-2 pointer-events-none'
        )}
        style={{
          background: 'rgba(22,27,34,0.98)',
          border: '1px solid rgba(255,255,255,0.1)',
          boxShadow: '0 25px 60px rgba(0,0,0,0.6)',
        }}
      >
        {/* Header */}
        <div className="px-4 pt-4 pb-1 flex items-center justify-between">
          <span className="text-[10px] uppercase tracking-[0.2em] font-bold" style={{ color: '#8b949e' }}>
            Navigate
          </span>
          {user && (
            <div className="flex items-center gap-2">
              <div
                className="w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-bold"
                style={{ background: '#1d4ed8', color: 'white' }}
              >
                {initials}
              </div>
              <span className="text-[11px] font-medium truncate max-w-[80px]" style={{ color: '#f0f6fc' }}>
                {user.name ?? user.email}
              </span>
            </div>
          )}
        </div>

        {/* Nav grid */}
        <div className="grid grid-cols-3 gap-1 p-2">
          {items.map(({ label, icon: Icon, href, badge }: typeof items[0]) => {
            const isActive = activeHref.startsWith(href);
            return (
              <button
                key={href}
                onClick={() => handleNav(href)}
                className={cn(
                  'relative rounded-xl p-3 flex flex-col items-center gap-1.5 cursor-pointer transition-all text-left border',
                  isActive
                    ? 'border-[#1d4ed8]/40 ring-1 ring-[#1d4ed8]/20 bg-white/[0.06]'
                    : 'border-transparent bg-white/[0.04] hover:bg-white/[0.1]'
                )}
              >
                <div
                  className={cn(
                    'w-10 h-10 rounded-xl flex items-center justify-center relative transition-colors'
                  )}
                  style={{
                    background: isActive ? 'rgba(29,78,216,0.3)' : 'rgba(255,255,255,0.06)',
                    color: isActive ? '#60a5fa' : '#8b949e',
                  }}
                >
                  <Icon size={20} />
                  {badge && (
                    <div
                      className="absolute -top-1 -right-1 text-white text-[9px] font-bold h-4 min-w-[16px] px-1 rounded-full flex items-center justify-center"
                      style={{ background: '#1d4ed8', border: '2px solid rgba(22,27,34,0.98)' }}
                    >
                      {badge}
                    </div>
                  )}
                </div>
                <span
                  className="text-[10px] font-medium text-center truncate w-full"
                  style={{ color: isActive ? '#f0f6fc' : '#8b949e' }}
                >
                  {label}
                </span>
              </button>
            );
          })}
        </div>

        {/* Footer actions */}
        <div
          className="flex items-center gap-1 px-3 pb-3 pt-1 border-t"
          style={{ borderColor: 'rgba(255,255,255,0.06)' }}
        >
          <button
            onClick={() => handleNav('/dashboard/settings')}
            className="flex-1 flex items-center gap-2 px-3 py-2 rounded-xl transition-colors text-left"
            style={{ color: '#8b949e' }}
            onMouseEnter={e => (e.currentTarget.style.background = 'rgba(255,255,255,0.06)')}
            onMouseLeave={e => (e.currentTarget.style.background = '')}
          >
            <Settings size={14} />
            <span className="text-[11px] font-medium">Settings</span>
          </button>
          {user ? (
            <button
              onClick={() => { signOut(); setOpen(false); }}
              className="flex items-center gap-2 px-3 py-2 rounded-xl transition-colors"
              style={{ color: '#f87171' }}
              onMouseEnter={e => (e.currentTarget.style.background = 'rgba(248,113,113,0.1)')}
              onMouseLeave={e => (e.currentTarget.style.background = '')}
            >
              <LogOut size={14} />
              <span className="text-[11px] font-medium">Sign out</span>
            </button>
          ) : (
            <button
              onClick={() => handleNav('/dashboard')}
              className="flex items-center gap-2 px-3 py-2 rounded-xl transition-colors"
              style={{ color: '#60a5fa' }}
              onMouseEnter={e => (e.currentTarget.style.background = 'rgba(96,165,250,0.1)')}
              onMouseLeave={e => (e.currentTarget.style.background = '')}
            >
              <User size={14} />
              <span className="text-[11px] font-medium">Sign in</span>
            </button>
          )}
        </div>
      </div>

      {/* FAB */}
      <button
        onClick={() => setOpen(o => !o)}
        aria-label="Open navigation"
        className={cn(
          'fixed bottom-6 right-6 z-50 w-14 h-14 rounded-full flex items-center justify-center',
          'transition-all duration-300 shadow-2xl hover:scale-105 active:scale-95'
        )}
        style={
          open
            ? { background: '#1e1e2d', color: 'white', boxShadow: '0 8px 30px rgba(0,0,0,0.4)' }
            : { background: '#4f46e5', color: 'white', boxShadow: '0 0 30px rgba(79,70,229,0.6)' }
        }
      >
        {open
          ? <X size={22} />
          : <LayoutGrid size={22} />
        }
      </button>
    </>
  );
};

export default FloatingNavHub;
