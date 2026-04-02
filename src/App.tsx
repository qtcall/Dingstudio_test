import React, { createContext, useContext, useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Menu, X, Instagram, MessageCircle, Settings, 
  Plus, Trash2, Edit2, Check, ChevronRight,
  Layout as LayoutIcon, Image as ImageIcon, Palette, Type, Save,
  Mail, Phone, Send
} from 'lucide-react';
import { cn } from './lib/utils';
import { PortfolioItem, SiteSettings, DEFAULT_SETTINGS, INITIAL_PORTFOLIO } from './types';

// --- Context ---
interface AppContextType {
  settings: SiteSettings;
  setSettings: (s: SiteSettings) => void;
  portfolio: PortfolioItem[];
  setPortfolio: (p: PortfolioItem[]) => void;
  isAdmin: boolean;
  setIsAdmin: (b: boolean) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

const useApp = () => {
  const context = useContext(AppContext);
  if (!context) throw new Error('useApp must be used within AppProvider');
  return context;
};

// --- Components ---

const Navbar = () => {
  const { settings, isAdmin, setIsAdmin } = useApp();
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  const navLinks = [
    { name: '홈', path: '/' },
    { name: '포트폴리오', path: '/portfolio' },
    { name: '서비스', path: '/services' },
  ];

  return (
    <nav className="fixed top-0 w-full z-50 bg-black/80 backdrop-blur-md border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link to="/" className="text-2xl font-bold tracking-tighter" style={{ color: settings.accentColor }}>
            {settings.brandName}
          </Link>
          
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-8">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.path}
                  className={cn(
                    "px-3 py-2 rounded-md text-sm font-medium transition-colors",
                    location.pathname === link.path 
                      ? "text-white" 
                      : "text-gray-400 hover:text-white"
                  )}
                >
                  {link.name}
                </Link>
              ))}
              <button 
                onClick={() => setIsAdmin(!isAdmin)}
                className="p-2 rounded-full hover:bg-white/10 transition-colors"
                title="관리자 모드"
              >
                <Settings size={20} className={isAdmin ? "text-purple-500" : "text-gray-400"} />
              </button>
            </div>
          </div>

          <div className="md:hidden flex items-center gap-4">
            <button onClick={() => setIsAdmin(!isAdmin)} className="p-2">
              <Settings size={20} className={isAdmin ? "text-purple-500" : "text-gray-400"} />
            </button>
            <button onClick={() => setIsOpen(!isOpen)} className="text-gray-400 hover:text-white">
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="md:hidden bg-black border-b border-white/10"
          >
            <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.path}
                  onClick={() => setIsOpen(false)}
                  className="block px-3 py-2 rounded-md text-base font-medium text-gray-400 hover:text-white hover:bg-white/5"
                >
                  {link.name}
                </Link>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Footer = () => {
  const { settings } = useApp();
  return (
    <footer className="bg-black border-t border-white/10 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center gap-8">
          <div>
            <h2 className="text-2xl font-bold mb-2" style={{ color: settings.accentColor }}>{settings.brandName}</h2>
            <p className="text-gray-500 max-w-xs">현대적이고 감각적인 디자인 솔루션을 제공하는 전문 에이전시입니다.</p>
          </div>
          <div className="flex gap-6">
            <a href={settings.instagramUrl} target="_blank" rel="noreferrer" className="text-gray-400 hover:text-white transition-colors">
              <Instagram size={24} />
            </a>
            <a href={settings.kakaoUrl} target="_blank" rel="noreferrer" className="text-gray-400 hover:text-white transition-colors">
              <MessageCircle size={24} />
            </a>
          </div>
        </div>
        <div className="mt-12 pt-8 border-t border-white/5 text-center text-gray-600 text-sm">
          © 2024 {settings.brandName}. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

const AdminDashboard = () => {
  const { settings, setSettings, portfolio, setPortfolio } = useApp();
  const [activeTab, setActiveTab] = useState<'design' | 'portfolio'>('design');

  const updateSetting = (key: keyof SiteSettings, value: string) => {
    setSettings({ ...settings, [key]: value });
  };

  const addPortfolioItem = () => {
    const newItem: PortfolioItem = {
      id: Date.now().toString(),
      title: '새 프로젝트',
      category: 'logo',
      imageUrl: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&q=80&w=800',
      description: '프로젝트 설명을 입력하세요.'
    };
    setPortfolio([newItem, ...portfolio]);
  };

  const deletePortfolioItem = (id: string) => {
    setPortfolio(portfolio.filter(item => item.id !== id));
  };

  const updatePortfolioItem = (id: string, updates: Partial<PortfolioItem>) => {
    setPortfolio(portfolio.map(item => item.id === id ? { ...item, ...updates } : item));
  };

  return (
    <div className="fixed right-4 bottom-4 z-[100] w-full max-w-md bg-zinc-900 border border-white/20 rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[80vh]">
      <div className="p-4 bg-zinc-800 border-b border-white/10 flex items-center justify-between">
        <h3 className="font-bold flex items-center gap-2">
          <Settings size={18} className="text-purple-500" />
          관리자 대시보드
        </h3>
        <div className="flex items-center gap-3">
          <div className="flex gap-1 bg-black/30 p-1 rounded-full">
            <button 
              onClick={() => setActiveTab('design')}
              className={cn("px-3 py-1 rounded-full text-[10px] font-bold transition-all", activeTab === 'design' ? "bg-purple-600 text-white" : "text-gray-500 hover:text-gray-300")}
            >
              디자인
            </button>
            <button 
              onClick={() => setActiveTab('portfolio')}
              className={cn("px-3 py-1 rounded-full text-[10px] font-bold transition-all", activeTab === 'portfolio' ? "bg-purple-600 text-white" : "text-gray-500 hover:text-gray-300")}
            >
              포트폴리오
            </button>
          </div>
          <button onClick={() => setIsAdmin(false)} className="p-1 hover:bg-white/10 rounded-full transition-colors">
            <X size={18} className="text-gray-400" />
          </button>
        </div>
      </div>

      <div className="p-6 overflow-y-auto flex-1 space-y-6">
        {activeTab === 'design' ? (
          <div className="space-y-4">
            <div className="space-y-2">
              <label className="text-xs text-gray-400 uppercase tracking-wider font-bold">브랜드 이름</label>
              <input 
                type="text" 
                value={settings.brandName} 
                onChange={(e) => updateSetting('brandName', e.target.value)}
                className="w-full bg-black/50 border border-white/10 rounded-lg px-3 py-2 focus:border-purple-500 outline-none transition-colors"
              />
            </div>
            <div className="space-y-2">
              <label className="text-xs text-gray-400 uppercase tracking-wider font-bold">슬로건</label>
              <textarea 
                value={settings.slogan} 
                onChange={(e) => updateSetting('slogan', e.target.value)}
                className="w-full bg-black/50 border border-white/10 rounded-lg px-3 py-2 focus:border-purple-500 outline-none transition-colors h-20 resize-none"
              />
            </div>
            <div className="space-y-2">
              <label className="text-xs text-gray-400 uppercase tracking-wider font-bold">포인트 컬러</label>
              <div className="flex gap-2">
                <input 
                  type="color" 
                  value={settings.accentColor} 
                  onChange={(e) => updateSetting('accentColor', e.target.value)}
                  className="h-10 w-20 bg-transparent border-none cursor-pointer"
                />
                <input 
                  type="text" 
                  value={settings.accentColor} 
                  onChange={(e) => updateSetting('accentColor', e.target.value)}
                  className="flex-1 bg-black/50 border border-white/10 rounded-lg px-3 py-2 focus:border-purple-500 outline-none transition-colors font-mono"
                />
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-xs text-gray-400 uppercase tracking-wider font-bold">히어로 이미지 URL</label>
              <input 
                type="text" 
                value={settings.heroImage} 
                onChange={(e) => updateSetting('heroImage', e.target.value)}
                className="w-full bg-black/50 border border-white/10 rounded-lg px-3 py-2 focus:border-purple-500 outline-none transition-colors"
              />
            </div>
          </div>
        ) : (
          <div className="space-y-4">
            <button 
              onClick={addPortfolioItem}
              className="w-full py-3 border-2 border-dashed border-white/10 rounded-xl hover:border-purple-500/50 hover:bg-purple-500/5 transition-all flex items-center justify-center gap-2 text-gray-400 hover:text-purple-400"
            >
              <Plus size={18} />
              새 프로젝트 추가
            </button>
            
            <div className="space-y-4">
              {portfolio.map((item) => (
                <div key={item.id} className="p-4 bg-black/30 border border-white/5 rounded-xl space-y-3">
                  <div className="flex justify-between items-start">
                    <input 
                      type="text" 
                      value={item.title} 
                      onChange={(e) => updatePortfolioItem(item.id, { title: e.target.value })}
                      className="bg-transparent font-bold focus:text-purple-400 outline-none"
                    />
                    <button onClick={() => deletePortfolioItem(item.id)} className="text-gray-600 hover:text-red-500 transition-colors">
                      <Trash2 size={16} />
                    </button>
                  </div>
                  <select 
                    value={item.category}
                    onChange={(e) => updatePortfolioItem(item.id, { category: e.target.value as any })}
                    className="w-full bg-zinc-800 border border-white/10 rounded px-2 py-1 text-sm outline-none"
                  >
                    <option value="logo">로고 디자인</option>
                    <option value="web">웹사이트</option>
                    <option value="branding">브랜딩</option>
                  </select>
                  <input 
                    type="text" 
                    placeholder="이미지 URL"
                    value={item.imageUrl} 
                    onChange={(e) => updatePortfolioItem(item.id, { imageUrl: e.target.value })}
                    className="w-full bg-zinc-800 border border-white/10 rounded px-2 py-1 text-xs outline-none"
                  />
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
      
      <div className="p-4 bg-zinc-800 border-t border-white/10">
        <p className="text-[10px] text-center text-gray-500">모든 변경사항은 실시간으로 반영되며 브라우저에 저장됩니다.</p>
      </div>
    </div>
  );
};

const Contact = () => {
  const { settings } = useApp();
  const [formData, setFormData] = useState({
    name: '',
    contact: '',
    email: '',
    content: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    try {
      const response = await fetch('https://formspree.io/f/xykbdzzv', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify(formData)
      });

      if (response.ok) {
        setIsSubmitted(true);
        setFormData({ name: '', contact: '', email: '', content: '' });
        setTimeout(() => setIsSubmitted(false), 5000);
      } else {
        const errorData = await response.json();
        alert(errorData.error || '문의 전송 중 오류가 발생했습니다. 다시 시도해 주세요.');
      }
    } catch (error) {
      console.error('Formspree error:', error);
      alert('네트워크 오류가 발생했습니다. 인터넷 연결을 확인해 주세요.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        <div className="space-y-8">
          <div className="space-y-4">
            <h2 className="text-4xl md:text-5xl font-bold leading-tight">
              프로젝트를 함께<br />시작해볼까요?
            </h2>
            <p className="text-gray-400 text-lg">
              당신의 아이디어가 딩스튜디오를 만나면 현실이 됩니다.<br />
              가벼운 문의라도 언제든 환영합니다.
            </p>
          </div>

          <div className="space-y-6">
            <div className="flex items-center gap-4 group">
              <div className="w-12 h-12 rounded-2xl bg-zinc-900 flex items-center justify-center text-purple-500 group-hover:bg-purple-500 group-hover:text-white transition-all">
                <Mail size={24} />
              </div>
              <div>
                <p className="text-xs text-gray-500 uppercase font-bold tracking-widest">Email</p>
                <p className="text-lg font-medium">gisoian@daum.net</p>
              </div>
            </div>
            <div className="flex items-center gap-4 group">
              <div className="w-12 h-12 rounded-2xl bg-zinc-900 flex items-center justify-center text-purple-500 group-hover:bg-purple-500 group-hover:text-white transition-all">
                <Phone size={24} />
              </div>
              <div>
                <p className="text-xs text-gray-500 uppercase font-bold tracking-widest">Phone</p>
                <p className="text-lg font-medium">010-1234-5678</p>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-zinc-900/50 border border-white/5 p-8 md:p-10 rounded-[2rem] backdrop-blur-sm relative overflow-hidden">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-400">이름</label>
                <input 
                  required
                  name="name"
                  type="text" 
                  placeholder="홍길동"
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                  className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-3 focus:border-purple-500 outline-none transition-colors"
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-400">연락처</label>
                <input 
                  required
                  name="contact"
                  type="text" 
                  placeholder="010-0000-0000"
                  value={formData.contact}
                  onChange={(e) => setFormData({...formData, contact: e.target.value})}
                  className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-3 focus:border-purple-500 outline-none transition-colors"
                />
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-400">이메일</label>
              <input 
                required
                name="email"
                type="email" 
                placeholder="example@email.com"
                value={formData.email}
                onChange={(e) => setFormData({...formData, email: e.target.value})}
                className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-3 focus:border-purple-500 outline-none transition-colors"
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-400">프로젝트 내용</label>
              <textarea 
                required
                name="message"
                placeholder="어떤 프로젝트를 구상 중이신가요?"
                value={formData.content}
                onChange={(e) => setFormData({...formData, content: e.target.value})}
                className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-3 focus:border-purple-500 outline-none transition-colors h-32 resize-none"
              />
            </div>
            
            <button 
              disabled={isSubmitting}
              className="w-full py-4 rounded-xl font-bold text-lg transition-all flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
              style={{ backgroundColor: settings.accentColor }}
            >
              {isSubmitting ? (
                <motion.div 
                  animate={{ rotate: 360 }}
                  transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                >
                  <Settings size={20} />
                </motion.div>
              ) : (
                <>
                  문의 보내기
                  <Send size={18} />
                </>
              )}
            </button>
          </form>

          <AnimatePresence>
            {isSubmitted && (
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="absolute inset-0 bg-black/90 backdrop-blur-md flex flex-col items-center justify-center text-center p-6"
              >
                <div className="w-16 h-16 bg-green-500 rounded-full flex items-center justify-center mb-4">
                  <Check size={32} className="text-white" />
                </div>
                <h3 className="text-2xl font-bold mb-2">문의가 접수되었습니다!</h3>
                <p className="text-gray-400">빠른 시일 내에 담당자가 연락드리겠습니다.</p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};

// --- Pages ---

const Home = () => {
  const { settings, portfolio } = useApp();
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent) => {
    const { clientX, clientY } = e;
    setMousePos({ x: clientX, y: clientY });
  };
  
  return (
    <div className="space-y-24 pb-24" onMouseMove={handleMouseMove}>
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden bg-black">
        <div className="absolute inset-0 z-0">
          {/* Main Abstract Background Image */}
          <motion.img 
            initial={{ scale: 1.1 }}
            animate={{ scale: 1 }}
            transition={{ duration: 2, ease: "easeOut" }}
            src="https://images.unsplash.com/photo-1536566482680-fca31930a0bd?auto=format&fit=crop&q=80&w=1920" 
            alt="Hero Background" 
            className="w-full h-full object-cover opacity-60"
            referrerPolicy="no-referrer"
          />
          
          {/* Interactive Spotlight Effect */}
          <motion.div 
            className="absolute inset-0 pointer-events-none z-10"
            animate={{
              background: `radial-gradient(600px circle at ${mousePos.x}px ${mousePos.y}px, rgba(138, 43, 226, 0.15), transparent 80%)`
            }}
          />

          {/* Dark Overlays */}
          <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-black z-0" />
          <div className="absolute inset-0 bg-black/20 backdrop-blur-[2px]" />
        </div>
        
        <div className="relative z-20 text-center px-4 max-w-4xl">
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-5xl md:text-7xl font-black tracking-tighter mb-6 leading-tight"
          >
            {settings.slogan}
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-xl text-gray-400 mb-10"
          >
            당신의 브랜드에 생명력을 불어넣는 감각적인 디자인 솔루션
          </motion.p>
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.4 }}
          >
            <Link 
              to="/portfolio"
              className="px-8 py-4 rounded-full font-bold text-lg transition-all hover:scale-105 active:scale-95"
              style={{ backgroundColor: settings.accentColor }}
            >
              포트폴리오 보기
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Services Summary */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-4">우리의 서비스</h2>
          <div className="w-20 h-1 mx-auto rounded-full" style={{ backgroundColor: settings.accentColor }} />
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {[
            { title: '로고 디자인', desc: '브랜드의 정체성을 담은 유니크하고 상징적인 로고를 제작합니다.', icon: <Palette size={40} /> },
            { title: '웹사이트 제작', desc: '최신 트렌드를 반영한 고퀄리티 반응형 웹사이트를 구축합니다.', icon: <LayoutIcon size={40} /> },
          ].map((service, i) => (
            <motion.div 
              key={i}
              whileHover={{ y: -10 }}
              className="p-10 rounded-3xl bg-zinc-900/50 border border-white/5 hover:border-white/20 transition-all group"
            >
              <div className="mb-6 text-purple-500 group-hover:scale-110 transition-transform duration-300">
                {service.icon}
              </div>
              <h3 className="text-2xl font-bold mb-4">{service.title}</h3>
              <p className="text-gray-400 leading-relaxed">{service.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Portfolio Summary */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-end mb-12">
          <div>
            <h2 className="text-3xl md:text-5xl font-bold mb-4">최근 작업물</h2>
            <p className="text-gray-500">딩스튜디오의 감각이 담긴 프로젝트들입니다.</p>
          </div>
          <Link to="/portfolio" className="hidden md:flex items-center gap-2 text-gray-400 hover:text-white transition-colors">
            전체보기 <ChevronRight size={20} />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {portfolio.slice(0, 3).map((item) => (
            <motion.div 
              key={item.id}
              layoutId={item.id}
              className="group relative aspect-square rounded-2xl overflow-hidden bg-zinc-900"
            >
              <img 
                src={item.imageUrl} 
                alt={item.title} 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                <span className="text-xs font-bold uppercase tracking-widest text-purple-400 mb-2">{item.category}</span>
                <h3 className="text-xl font-bold">{item.title}</h3>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Contact Section */}
      <Contact />
    </div>
  );
};

const Portfolio = () => {
  const { settings, portfolio } = useApp();
  const [filter, setFilter] = useState<'all' | 'logo' | 'web' | 'branding'>('all');

  const filtered = filter === 'all' ? portfolio : portfolio.filter(p => p.category === filter);

  return (
    <div className="pt-32 pb-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="text-center mb-16">
        <h1 className="text-4xl md:text-6xl font-bold mb-6">포트폴리오</h1>
        <div className="flex flex-wrap justify-center gap-4">
          {['all', 'logo', 'web', 'branding'].map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f as any)}
              className={cn(
                "px-6 py-2 rounded-full text-sm font-bold transition-all",
                filter === f 
                  ? "bg-white text-black" 
                  : "bg-white/5 text-gray-400 hover:bg-white/10"
              )}
            >
              {f === 'all' ? '전체' : f === 'logo' ? '로고' : f === 'web' ? '웹사이트' : '브랜딩'}
            </button>
          ))}
        </div>
      </div>

      <motion.div 
        layout
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
      >
        <AnimatePresence mode="popLayout">
          {filtered.map((item) => (
            <motion.div
              key={item.id}
              layout
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="group bg-zinc-900 rounded-3xl overflow-hidden border border-white/5 hover:border-white/20 transition-all"
            >
              <div className="aspect-[4/3] overflow-hidden">
                <img 
                  src={item.imageUrl} 
                  alt={item.title} 
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="p-6">
                <span className="text-xs font-bold text-purple-500 uppercase tracking-widest mb-2 block">{item.category}</span>
                <h3 className="text-xl font-bold mb-2">{item.title}</h3>
                <p className="text-gray-500 text-sm">{item.description}</p>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>
    </div>
  );
};

const Services = () => {
  const { settings } = useApp();
  
  return (
    <div className="pt-32 pb-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mb-24">
        <h1 className="text-4xl md:text-6xl font-bold mb-8">브랜드의 가치를<br/>디자인으로 증명합니다.</h1>
        <p className="text-xl text-gray-400 leading-relaxed">
          딩스튜디오는 단순한 디자인을 넘어 브랜드의 본질을 탐구합니다. 
          우리는 클라이언트의 비전을 시각적 언어로 번역하여 시장에서 돋보이는 존재감을 만들어냅니다.
        </p>
      </div>

      <div className="space-y-32">
        {[
          {
            title: '로고 디자인',
            subtitle: '브랜드의 첫인상, 그 이상의 가치',
            desc: '로고는 브랜드의 얼굴입니다. 우리는 브랜드의 핵심 가치를 압축하여 가장 간결하면서도 강력한 상징을 만들어냅니다. 시장 조사부터 컨셉 도출, 정교한 그래픽 작업까지 체계적인 프로세스를 거칩니다.',
            features: ['유니크한 심볼 제작', '타이포그래피 커스텀', '브랜드 가이드라인 제공', '다양한 어플리케이션 제안'],
            image: 'https://images.unsplash.com/photo-1572044162444-ad60f128bde2?auto=format&fit=crop&q=80&w=1200'
          },
          {
            title: '홈페이지 제작',
            subtitle: '디지털 공간에서의 완벽한 브랜드 경험',
            desc: '단순히 예쁜 사이트가 아닌, 비즈니스 목적에 부합하는 전략적인 웹사이트를 구축합니다. 사용자 경험(UX)을 최우선으로 고려하며, 모든 기기에서 완벽하게 작동하는 반응형 기술을 적용합니다.',
            features: ['반응형 레이아웃', '최적화된 UX/UI', 'SEO 검색 엔진 최적화', '관리자 페이지 제공'],
            image: 'https://images.unsplash.com/photo-1547658719-da2b51169166?auto=format&fit=crop&q=80&w=1200'
          }
        ].map((service, i) => (
          <div key={i} className={cn("flex flex-col gap-12 items-center", i % 2 === 1 ? "md:flex-row-reverse" : "md:flex-row")}>
            <div className="flex-1 space-y-6">
              <span className="text-purple-500 font-bold tracking-widest uppercase">{service.subtitle}</span>
              <h2 className="text-3xl md:text-5xl font-bold">{service.title}</h2>
              <p className="text-gray-400 leading-relaxed text-lg">{service.desc}</p>
              <ul className="grid grid-cols-2 gap-4">
                {service.features.map((f, j) => (
                  <li key={j} className="flex items-center gap-2 text-gray-300">
                    <Check size={16} className="text-purple-500" /> {f}
                  </li>
                ))}
              </ul>
            </div>
            <div className="flex-1 w-full aspect-video rounded-3xl overflow-hidden">
              <img 
                src={service.image} 
                alt={service.title} 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

// --- Main App ---

export default function App() {
  const [settings, setSettings] = useState<SiteSettings>(() => {
    const saved = localStorage.getItem('ding_settings');
    return saved ? JSON.parse(saved) : DEFAULT_SETTINGS;
  });

  const [portfolio, setPortfolio] = useState<PortfolioItem[]>(() => {
    const saved = localStorage.getItem('ding_portfolio');
    return saved ? JSON.parse(saved) : INITIAL_PORTFOLIO;
  });

  const [isAdmin, setIsAdmin] = useState(false);

  useEffect(() => {
    localStorage.setItem('ding_settings', JSON.stringify(settings));
  }, [settings]);

  useEffect(() => {
    localStorage.setItem('ding_portfolio', JSON.stringify(portfolio));
  }, [portfolio]);

  return (
    <AppContext.Provider value={{ settings, setSettings, portfolio, setPortfolio, isAdmin, setIsAdmin }}>
      <Router>
        <div className="min-h-screen bg-black text-white font-sans selection:bg-purple-500 selection:text-white">
          <Navbar />
          
          <main>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/portfolio" element={<Portfolio />} />
              <Route path="/services" element={<Services />} />
            </Routes>
          </main>

          <Footer />

          <AnimatePresence>
            {isAdmin && (
              <motion.div
                initial={{ opacity: 0, scale: 0.95, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: 20 }}
              >
                <AdminDashboard />
              </motion.div>
            )}
          </AnimatePresence>

          {/* Floating Action Buttons */}
          <div className="fixed left-6 bottom-6 z-40 flex flex-col gap-3">
            <a 
              href={settings.kakaoUrl} 
              target="_blank" 
              rel="noreferrer"
              className="w-14 h-14 bg-[#FEE500] text-black rounded-full flex items-center justify-center shadow-lg hover:scale-110 transition-transform"
            >
              <MessageCircle size={28} />
            </a>
          </div>
        </div>
      </Router>
    </AppContext.Provider>
  );
}
