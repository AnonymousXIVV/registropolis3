import React, { useState, useRef, useEffect } from 'react';
import { v4 as uuidv4 } from 'uuid';
import {
  Search, Send, Paperclip, Smile, MessageSquare, Phone, Video,
  MoreVertical, ArrowLeft, Check, CheckCheck, MapPin, PlusCircle, Info,
} from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { ScrollArea } from '@/components/ui/scroll-area';
import { cn } from '@/lib/utils';
import { useIsMobile } from '@/hooks/use-mobile';
import { format } from 'date-fns';

/* ─── Types ──────────────────────────────────────────────────── */

interface Message {
  id: string;
  content: string;
  sender: 'me' | 'them';
  timestamp: Date;
  status: 'sent' | 'delivered' | 'read';
  type: 'text' | 'image' | 'location';
  media?: string;
}

interface Contact {
  id: string;
  name: string;
  lastMessage: string;
  time: string;
  unread: number;
  online: boolean;
  category: string;
  avatar: string;
  messages: Message[];
}

/* ─── Mock data ───────────────────────────────────────────────── */

const CONTACTS: Contact[] = [
  {
    id: '1', name: 'Alex Johnson', lastMessage: 'Is the mountain bike still available?',
    time: '2m', unread: 3, online: true, category: 'Marketplace',
    avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?q=80&w=100&auto=format&fit=crop',
    messages: [
      { id: 'a1', content: 'Hey! I saw your listing for the mountain bike.', sender: 'them', timestamp: new Date(Date.now() - 1800000), status: 'read', type: 'text' },
      { id: 'a2', content: 'Yes it is! Would you like to come see it?', sender: 'me', timestamp: new Date(Date.now() - 600000), status: 'read', type: 'text' },
      { id: 'a3', content: 'Is the mountain bike still available?', sender: 'them', timestamp: new Date(Date.now() - 120000), status: 'delivered', type: 'text' },
    ],
  },
  {
    id: '2', name: 'Tasty Bites', lastMessage: 'Your order is being prepared!',
    time: '15m', unread: 1, online: true, category: 'Food',
    avatar: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?q=80&w=100&auto=format&fit=crop',
    messages: [
      { id: 'b1', content: 'Hi, I just placed an order.', sender: 'me', timestamp: new Date(Date.now() - 1200000), status: 'read', type: 'text' },
      { id: 'b2', content: 'Thanks for your order! We received it.', sender: 'them', timestamp: new Date(Date.now() - 1080000), status: 'read', type: 'text' },
      { id: 'b3', content: 'Your order is being prepared!', sender: 'them', timestamp: new Date(Date.now() - 900000), status: 'delivered', type: 'text' },
    ],
  },
  {
    id: '3', name: 'Michael K. (Driver)', lastMessage: "I'm 5 minutes away",
    time: '32m', unread: 0, online: true, category: 'Taxi',
    avatar: 'https://images.unsplash.com/photo-1599566150163-29194dcaad36?q=80&w=100&auto=format&fit=crop',
    messages: [
      { id: 'c1', content: 'I have accepted your ride request.', sender: 'them', timestamp: new Date(Date.now() - 2400000), status: 'read', type: 'text' },
      { id: 'c2', content: 'Great! How far are you?', sender: 'me', timestamp: new Date(Date.now() - 2280000), status: 'read', type: 'text' },
      { id: 'c3', content: "I'm 5 minutes away", sender: 'them', timestamp: new Date(Date.now() - 1920000), status: 'read', type: 'text' },
    ],
  },
  {
    id: '4', name: 'Sarah Miller', lastMessage: 'The coffee table is already sold, sorry!',
    time: '2h', unread: 0, online: false, category: 'Marketplace',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=100&auto=format&fit=crop',
    messages: [
      { id: 'd1', content: 'Hi Sarah, is the coffee table still available?', sender: 'me', timestamp: new Date(Date.now() - 7800000), status: 'read', type: 'text' },
      { id: 'd2', content: 'The coffee table is already sold, sorry!', sender: 'them', timestamp: new Date(Date.now() - 7200000), status: 'read', type: 'text' },
    ],
  },
  {
    id: '5', name: 'Spice Garden', lastMessage: "We have a lunch special — 20% off!",
    time: '3h', unread: 0, online: true, category: 'Food',
    avatar: 'https://images.unsplash.com/photo-1552566626-52f8b828add9?q=80&w=100&auto=format&fit=crop',
    messages: [
      { id: 'e1', content: "We have a lunch special today — 20% off!", sender: 'them', timestamp: new Date(Date.now() - 10800000), status: 'read', type: 'text' },
      { id: 'e2', content: 'What dishes are included?', sender: 'me', timestamp: new Date(Date.now() - 10500000), status: 'read', type: 'text' },
      { id: 'e3', content: 'All curries and biryanis. Would you like to order?', sender: 'them', timestamp: new Date(Date.now() - 10200000), status: 'read', type: 'text' },
    ],
  },
  {
    id: '6', name: 'David Chen', lastMessage: "I can do $800, final offer",
    time: '1d', unread: 0, online: false, category: 'Marketplace',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=100&auto=format&fit=crop',
    messages: [
      { id: 'f1', content: "Would you take $750 for the Trek bike?", sender: 'them', timestamp: new Date(Date.now() - 86400000), status: 'read', type: 'text' },
      { id: 'f2', content: "The lowest I can go is $820.", sender: 'me', timestamp: new Date(Date.now() - 82800000), status: 'read', type: 'text' },
      { id: 'f3', content: "I can do $800, final offer", sender: 'them', timestamp: new Date(Date.now() - 79200000), status: 'read', type: 'text' },
    ],
  },
  {
    id: '7', name: 'Support Team', lastMessage: 'Is there anything else we can help with?',
    time: '2d', unread: 0, online: true, category: 'Support',
    avatar: 'https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?q=80&w=100&auto=format&fit=crop',
    messages: [
      { id: 'g1', content: 'Hello! How can we help you today?', sender: 'them', timestamp: new Date(Date.now() - 172800000), status: 'read', type: 'text' },
      { id: 'g2', content: 'I have a question about posting a listing.', sender: 'me', timestamp: new Date(Date.now() - 169200000), status: 'read', type: 'text' },
      { id: 'g3', content: 'Go to Marketplace and tap "My Listings" to create one.', sender: 'them', timestamp: new Date(Date.now() - 165600000), status: 'read', type: 'text' },
      { id: 'g4', content: 'Is there anything else we can help with?', sender: 'them', timestamp: new Date(Date.now() - 162000000), status: 'read', type: 'text' },
    ],
  },
];

const CATEGORY_COLORS: Record<string, { bg: string; text: string }> = {
  Marketplace: { bg: 'rgba(147,51,234,0.35)', text: '#d8b4fe' },
  Food:        { bg: 'rgba(249,115,22,0.35)', text: '#fdba74' },
  Taxi:        { bg: 'rgba(34,197,94,0.35)',  text: '#86efac' },
  Support:     { bg: 'rgba(59,130,246,0.35)', text: '#93c5fd' },
};

const AUTO_REPLIES = [
  "Got it, thanks!",
  "Sure, let me check on that.",
  "That works for me!",
  "I'll get back to you shortly.",
  "Thanks for reaching out!",
  "Sounds good!",
];

/* ─── Empty state ─────────────────────────────────────────────── */

const EmptyState: React.FC = () => (
  <div className="flex-1 flex flex-col items-center justify-center gap-3 text-center p-8">
    <div
      className="w-16 h-16 rounded-full flex items-center justify-center"
      style={{ backgroundColor: 'rgba(29,78,216,0.2)' }}
    >
      <MessageSquare className="h-8 w-8" style={{ color: '#60a5fa' }} />
    </div>
    <h3 className="font-semibold text-lg" style={{ color: '#f0f6fc' }}>Your Messages</h3>
    <p className="text-sm max-w-xs leading-relaxed" style={{ color: '#8b949e' }}>
      Select a conversation to start chatting, or contact sellers, restaurants, and drivers directly from their listings.
    </p>
  </div>
);

/* ─── Main component ──────────────────────────────────────────── */

const MessagesSection: React.FC = () => {
  const isMobile = useIsMobile();
  const [contacts, setContacts] = useState<Contact[]>(CONTACTS);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [search, setSearch] = useState('');
  const [input, setInput] = useState('');
  const bottomRef = useRef<HTMLDivElement>(null);

  const selected = contacts.find(c => c.id === selectedId) ?? null;

  const filtered = search.trim()
    ? contacts.filter(c =>
        c.name.toLowerCase().includes(search.toLowerCase()) ||
        c.lastMessage.toLowerCase().includes(search.toLowerCase())
      )
    : contacts;

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [selected?.messages.length]);

  const handleSelect = (id: string) => {
    setSelectedId(id);
    setContacts(prev => prev.map(c => c.id === id ? { ...c, unread: 0 } : c));
  };

  const handleSend = () => {
    const text = input.trim();
    if (!text || !selectedId) return;

    const msg: Message = {
      id: uuidv4(), content: text, sender: 'me',
      timestamp: new Date(), status: 'sent', type: 'text',
    };

    setContacts(prev => prev.map(c =>
      c.id === selectedId
        ? { ...c, messages: [...c.messages, msg], lastMessage: text, time: 'now' }
        : c
    ));
    setInput('');

    setTimeout(() => {
      const reply: Message = {
        id: uuidv4(),
        content: AUTO_REPLIES[Math.floor(Math.random() * AUTO_REPLIES.length)],
        sender: 'them', timestamp: new Date(), status: 'delivered', type: 'text',
      };
      setContacts(prev => prev.map(c =>
        c.id === selectedId
          ? { ...c, messages: [...c.messages, reply], lastMessage: reply.content, time: 'now' }
          : c
      ));
    }, 1400);
  };

  const showList = !isMobile || !selectedId;
  const showChat = !isMobile || !!selectedId;

  return (
    <div
      className="flex h-full overflow-hidden"
      style={{ backgroundColor: '#0d1117', color: '#f0f6fc', fontFamily: "system-ui, -apple-system, 'Segoe UI', sans-serif" }}
    >
      {/* ── Sidebar ── */}
      {showList && (
        <div
          className={cn('flex flex-col shrink-0 border-r overflow-hidden', isMobile ? 'w-full' : 'w-[300px]')}
          style={{ backgroundColor: '#161b22', borderColor: '#30363d' }}
        >
          {/* Header */}
          <div className="p-4 flex items-center justify-between border-b shrink-0" style={{ borderColor: '#30363d' }}>
            <h2 className="text-xl font-bold" style={{ color: '#f0f6fc' }}>Messages</h2>
            <Button variant="ghost" size="icon" style={{ color: '#8b949e' }} className="hover:text-white">
              <PlusCircle size={20} />
            </Button>
          </div>

          {/* Search */}
          <div className="p-3 shrink-0">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 pointer-events-none" style={{ color: '#8b949e' }} />
              <Input
                placeholder="Search conversations..."
                className="pl-10 h-10 border-none rounded-xl text-sm focus-visible:ring-1 focus-visible:ring-[#1d4ed8]"
                style={{ backgroundColor: '#0d1117', color: '#f0f6fc' }}
                value={search}
                onChange={e => setSearch(e.target.value)}
              />
            </div>
          </div>

          {/* Contact list */}
          <ScrollArea className="flex-1">
            <div className="px-2 pb-4 space-y-0.5">
              {filtered.length > 0 ? filtered.map(c => {
                const catColor = CATEGORY_COLORS[c.category] ?? { bg: 'rgba(255,255,255,0.1)', text: '#f0f6fc' };
                return (
                  <button
                    key={c.id}
                    onClick={() => handleSelect(c.id)}
                    className="w-full flex items-center gap-3 p-3 rounded-xl cursor-pointer transition-colors text-left"
                    style={{ backgroundColor: c.id === selectedId ? '#1e3a5f' : undefined }}
                    onMouseEnter={e => { if (c.id !== selectedId) (e.currentTarget as HTMLElement).style.backgroundColor = '#1f2937'; }}
                    onMouseLeave={e => { if (c.id !== selectedId) (e.currentTarget as HTMLElement).style.backgroundColor = ''; }}
                  >
                    <div className="relative shrink-0">
                      <Avatar className="h-12 w-12">
                        <AvatarImage src={c.avatar} />
                        <AvatarFallback style={{ backgroundColor: '#30363d', color: 'white' }}>
                          {c.name.split(' ').map(n => n[0]).join('').slice(0, 2)}
                        </AvatarFallback>
                      </Avatar>
                      {c.online && (
                        <span
                          className="absolute bottom-0.5 right-0.5 w-3 h-3 rounded-full border-2"
                          style={{ backgroundColor: '#3fb950', borderColor: '#161b22' }}
                        />
                      )}
                    </div>

                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between mb-1">
                        <span className="font-semibold text-sm truncate" style={{ color: '#f0f6fc' }}>{c.name}</span>
                        {c.unread > 0 && (
                          <Badge
                            className="h-5 min-w-[20px] px-1.5 flex items-center justify-center rounded-full text-[10px] font-bold border-none shrink-0 ml-1"
                            style={{ backgroundColor: '#1d4ed8', color: 'white' }}
                          >
                            {c.unread}
                          </Badge>
                        )}
                      </div>
                      <div className="flex items-center gap-1.5">
                        <span
                          className="text-[10px] px-1.5 py-0.5 rounded font-medium uppercase tracking-wider shrink-0"
                          style={{ backgroundColor: catColor.bg, color: catColor.text }}
                        >
                          {c.category}
                        </span>
                        <p className="text-xs truncate" style={{ color: '#8b949e' }}>{c.lastMessage}</p>
                      </div>
                    </div>
                  </button>
                );
              }) : (
                <div className="py-16 text-center text-sm" style={{ color: '#8b949e' }}>
                  No conversations found
                </div>
              )}
            </div>
          </ScrollArea>
        </div>
      )}

      {/* ── Chat panel ── */}
      {showChat && (
        <div className="flex-1 flex flex-col overflow-hidden min-w-0" style={{ backgroundColor: '#0d1117' }}>
          {selected ? (
            <>
              {/* Chat header */}
              <header
                className="h-[72px] shrink-0 flex items-center justify-between px-4 border-b"
                style={{ borderColor: '#30363d', backgroundColor: '#0d1117' }}
              >
                <div className="flex items-center gap-3">
                  {isMobile && (
                    <Button variant="ghost" size="icon" className="h-8 w-8 shrink-0" style={{ color: '#8b949e' }} onClick={() => setSelectedId(null)}>
                      <ArrowLeft className="h-5 w-5" />
                    </Button>
                  )}
                  <div className="relative">
                    <Avatar className="h-10 w-10">
                      <AvatarImage src={selected.avatar} />
                      <AvatarFallback style={{ backgroundColor: '#30363d', color: 'white' }}>
                        {selected.name.split(' ').map(n => n[0]).join('').slice(0, 2)}
                      </AvatarFallback>
                    </Avatar>
                    {selected.online && (
                      <span
                        className="absolute bottom-0 right-0 w-3 h-3 rounded-full border-2"
                        style={{ backgroundColor: '#3fb950', borderColor: '#0d1117' }}
                      />
                    )}
                  </div>
                  <div>
                    <p className="font-bold text-sm leading-none mb-1" style={{ color: '#f0f6fc' }}>{selected.name}</p>
                    <span className="text-xs" style={{ color: selected.online ? '#3fb950' : '#8b949e' }}>
                      {selected.online ? 'Active now' : 'Offline'}
                    </span>
                  </div>
                </div>
                <div className="flex items-center gap-0.5 shrink-0">
                  <Button variant="ghost" size="icon" className="h-9 w-9" style={{ color: '#8b949e' }}><Phone className="h-4 w-4" /></Button>
                  <Button variant="ghost" size="icon" className="h-9 w-9" style={{ color: '#8b949e' }}><Video className="h-4 w-4" /></Button>
                  <Button variant="ghost" size="icon" className="h-9 w-9" style={{ color: '#8b949e' }}><Info className="h-4 w-4" /></Button>
                  <Button variant="ghost" size="icon" className="h-9 w-9" style={{ color: '#8b949e' }}><MoreVertical className="h-4 w-4" /></Button>
                </div>
              </header>

              {/* Messages */}
              <ScrollArea className="flex-1">
                <div className="px-6 py-6 flex flex-col gap-1 max-w-4xl mx-auto">
                  {/* Contact intro */}
                  <div className="flex flex-col items-center py-8 mb-2">
                    <Avatar className="h-20 w-20 mb-4 border-4" style={{ borderColor: '#161b22' }}>
                      <AvatarImage src={selected.avatar} />
                      <AvatarFallback className="text-2xl" style={{ backgroundColor: '#30363d', color: 'white' }}>
                        {selected.name.split(' ').map(n => n[0]).join('').slice(0, 2)}
                      </AvatarFallback>
                    </Avatar>
                    <h3 className="text-2xl font-bold" style={{ color: '#f0f6fc' }}>{selected.name}</h3>
                    <p className="text-sm mt-1 italic" style={{ color: '#8b949e' }}>Start of your conversation with {selected.name}</p>
                    <Badge
                      className="mt-3 border-none text-xs"
                      style={{
                        backgroundColor: CATEGORY_COLORS[selected.category]?.bg ?? 'rgba(255,255,255,0.1)',
                        color: CATEGORY_COLORS[selected.category]?.text ?? '#f0f6fc',
                      }}
                    >
                      {selected.category}
                    </Badge>
                  </div>

                  {selected.messages.map(msg => {
                    const isMe = msg.sender === 'me';
                    return (
                      <div key={msg.id} className={cn('flex mb-1', isMe ? 'justify-end' : 'justify-start')}>
                        <div
                          className={cn('max-w-[72%] px-4 py-2.5 rounded-2xl', isMe ? 'rounded-tr-none' : 'rounded-tl-none')}
                          style={{
                            backgroundColor: isMe ? '#1d4ed8' : '#21262d',
                            color: isMe ? 'white' : '#f0f6fc',
                          }}
                        >
                          {msg.type === 'text' && <p className="text-sm leading-relaxed break-words">{msg.content}</p>}
                          {msg.type === 'image' && msg.media && (
                            <img src={msg.media} alt="" className="rounded-xl max-w-full max-h-48 object-cover mb-1" />
                          )}
                          {msg.type === 'location' && (
                            <div className="flex items-center gap-2 py-0.5">
                              <MapPin className="h-4 w-4 shrink-0" style={{ color: '#60a5fa' }} />
                              <span className="text-sm">Shared a location</span>
                            </div>
                          )}
                          <div className={cn('flex items-center gap-1 mt-1', isMe ? 'justify-end' : 'justify-start')}>
                            <span className="text-[10px]" style={{ color: isMe ? 'rgba(255,255,255,0.55)' : '#8b949e' }}>
                              {format(msg.timestamp, 'HH:mm')}
                            </span>
                            {isMe && (
                              msg.status === 'read'
                                ? <CheckCheck className="h-3 w-3" style={{ color: 'rgba(255,255,255,0.55)' }} />
                                : <Check className="h-3 w-3" style={{ color: 'rgba(255,255,255,0.55)' }} />
                            )}
                          </div>
                        </div>
                      </div>
                    );
                  })}
                  <div ref={bottomRef} />
                </div>
              </ScrollArea>

              {/* Input */}
              <div className="shrink-0 p-4 px-6" style={{ backgroundColor: '#0d1117' }}>
                <div
                  className="flex items-center gap-2 px-4 py-2 rounded-xl border transition-shadow focus-within:shadow-[0_0_0_1px_#1d4ed8]"
                  style={{ backgroundColor: '#161b22', borderColor: '#30363d' }}
                >
                  <Button variant="ghost" size="icon" className="h-9 w-9 shrink-0" style={{ color: '#8b949e' }}>
                    <PlusCircle className="h-5 w-5" />
                  </Button>
                  <Button variant="ghost" size="icon" className="h-9 w-9 shrink-0 hidden sm:flex" style={{ color: '#8b949e' }}>
                    <Paperclip className="h-4 w-4" />
                  </Button>
                  <Input
                    placeholder={`Message ${selected.name}...`}
                    className="flex-1 h-10 border-none bg-transparent px-0 focus-visible:ring-0"
                    style={{ color: '#f0f6fc' }}
                    value={input}
                    onChange={e => setInput(e.target.value)}
                    onKeyDown={e => e.key === 'Enter' && !e.shiftKey && handleSend()}
                  />
                  <Button variant="ghost" size="icon" className="h-9 w-9 shrink-0 hidden sm:flex" style={{ color: '#8b949e' }}>
                    <Smile className="h-4 w-4" />
                  </Button>
                  <Button
                    size="icon"
                    className={cn(
                      'h-9 w-9 shrink-0 rounded-full transition-all border-none',
                      input.trim() ? 'scale-110' : 'bg-transparent'
                    )}
                    style={input.trim() ? { backgroundColor: '#1d4ed8', color: 'white' } : { color: '#8b949e' }}
                    onClick={handleSend}
                    disabled={!input.trim()}
                  >
                    <Send className="h-4 w-4" />
                  </Button>
                </div>
                <p className="text-center text-[10px] mt-2" style={{ color: '#8b949e' }}>
                  Messages are end-to-end encrypted. No one outside of this chat can read them.
                </p>
              </div>
            </>
          ) : (
            <EmptyState />
          )}
        </div>
      )}
    </div>
  );
};

export default MessagesSection;
