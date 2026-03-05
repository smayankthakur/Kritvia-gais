import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence, useInView, animate } from 'motion/react';
import { Menu, X, ChevronRight, ArrowRight, Zap, Shield, Globe, BarChart3, Layers, Lock, Search, Mail, Linkedin, Sun, Moon, Command } from 'lucide-react';
import { Page } from '../types';
import { searchContent, SearchResult } from '../services/searchService';

// --- Shared UI Components ---

export const Button = ({ 
  children, 
  variant = 'primary', 
  size = 'md',
  className = '', 
  onClick 
}: { 
  children: React.ReactNode; 
  variant?: 'primary' | 'secondary' | 'ghost'; 
  size?: 'sm' | 'md' | 'lg';
  className?: string;
  onClick?: () => void;
}) => {
  const baseClass = "font-semibold rounded-[12px] transition-all duration-300 active:scale-[0.98] flex items-center justify-center gap-2";
  const sizes = {
    sm: "px-4 py-2 text-sm",
    md: "px-8 py-4",
    lg: "px-10 py-5 text-lg"
  };
  const variants = {
    primary: "bg-gradient-to-r from-accent-blue to-accent-indigo text-white hover:shadow-[0_0_20px_rgba(59,130,246,0.4)]",
    secondary: "bg-text-main/5 border border-text-main/10 text-text-main hover:bg-text-main/10",
    ghost: "bg-transparent text-text-main hover:bg-text-main/5"
  };
  
  return (
    <button onClick={onClick} className={`${baseClass} ${sizes[size]} ${variants[variant]} ${className}`}>
      {children}
    </button>
  );
};

export const Card = ({ 
  children, 
  className = '',
  hoverGlow = true,
  onClick
}: { 
  children: React.ReactNode; 
  className?: string;
  hoverGlow?: boolean;
  key?: React.Key;
  onClick?: () => void;
}) => (
  <motion.div 
    onClick={onClick} 
    whileHover={onClick ? { 
      y: -8,
      scale: 1.005,
      transition: { duration: 0.4, ease: [0.22, 1, 0.36, 1] }
    } : {}}
    className={`glass-card p-8 group relative overflow-hidden transition-all duration-500 ${hoverGlow && onClick ? 'hover:border-accent-blue/40 hover:shadow-[0_20px_50px_rgba(0,0,0,0.5),0_0_30px_rgba(59,130,246,0.15)]' : ''} ${className} ${onClick ? 'cursor-pointer' : ''}`}
  >
    {hoverGlow && onClick && (
      <div className="absolute inset-0 bg-gradient-to-br from-accent-blue/10 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />
    )}
    <div className="relative z-10 h-full">
      {children}
    </div>
  </motion.div>
);

export const SectionTitle = ({ 
  subtitle, 
  title, 
  description,
  centered = false 
}: { 
  subtitle?: string; 
  title: string; 
  description?: string;
  centered?: boolean;
}) => (
  <div className={`mb-16 ${centered ? 'text-center' : ''}`}>
    {subtitle && (
      <span className="text-accent-blue font-display font-medium tracking-widest uppercase text-sm mb-4 block">
        {subtitle}
      </span>
    )}
    <h2 className="mb-6 max-w-3xl mx-auto">{title}</h2>
    {description && (
      <p className="max-w-2xl mx-auto">{description}</p>
    )}
  </div>
);

// --- Layout Components ---

export const Header = ({ currentPage, onPageChange }: { currentPage: Page, onPageChange: (p: Page) => void }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isDark, setIsDark] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState<SearchResult[]>([]);
  const [isSearchFocused, setIsSearchFocused] = useState(false);
  const searchInputRef = React.useRef<HTMLInputElement>(null);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        searchInputRef.current?.focus();
      }
      if (e.key === 'Escape') {
        setIsSearchFocused(false);
        searchInputRef.current?.blur();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  useEffect(() => {
    const results = searchContent(searchQuery);
    setSearchResults(results);
  }, [searchQuery]);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    
    // Check initial theme
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'light') {
      setIsDark(false);
      document.documentElement.classList.add('light');
    } else {
      setIsDark(true);
      document.documentElement.classList.remove('light');
    }
    
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleTheme = () => {
    const newIsDark = !isDark;
    setIsDark(newIsDark);
    if (newIsDark) {
      document.documentElement.classList.remove('light');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.add('light');
      localStorage.setItem('theme', 'light');
    }
  };

  const navItems: { label: string; page: Page }[] = [
    { label: 'Solutions', page: 'solutions' },
    { label: 'Industries', page: 'industries' },
    { label: 'Methodology', page: 'methodology' },
    { label: 'Case Studies', page: 'case-studies' },
    { label: 'Insights', page: 'insights' },
  ];

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-primary-bg border-b border-white/10 py-4 shadow-2xl' : 'bg-transparent py-8 border-b border-transparent'}`}>
      <div className="container-custom flex items-center justify-between">
        <div 
          className="flex items-center gap-2 cursor-pointer" 
          onClick={() => onPageChange('home')}
        >
          <div className="w-10 h-10 bg-gradient-to-br from-accent-blue to-accent-indigo rounded-lg flex items-center justify-center">
            <Layers className="w-6 h-6 text-white" />
          </div>
          <span className="text-2xl font-display font-bold tracking-tighter">KRITVIA</span>
        </div>

        <div className="hidden lg:flex flex-1 max-w-md mx-8 relative">
          <div className={`w-full flex items-center gap-2 px-4 py-2 rounded-full transition-all duration-300 ${isSearchFocused ? 'bg-surface border-accent-blue ring-2 ring-accent-blue/20' : 'bg-text-main/5 border-transparent'} border`}>
            <Search className={`w-4 h-4 ${isSearchFocused ? 'text-accent-blue' : 'text-text-muted'}`} />
            <input 
              ref={searchInputRef}
              type="text"
              placeholder="Search architecture, insights, services..."
              className="bg-transparent border-none outline-none text-sm w-full text-text-main placeholder:text-text-muted/50"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onFocus={() => setIsSearchFocused(true)}
              onBlur={() => setTimeout(() => setIsSearchFocused(false), 200)}
            />
            <div className="flex items-center gap-1 px-1.5 py-0.5 rounded border border-text-main/10 bg-text-main/5 text-[10px] text-text-muted font-mono">
              <Command className="w-2.5 h-2.5" />
              <span>K</span>
            </div>
          </div>

          <AnimatePresence>
            {isSearchFocused && searchQuery && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 10 }}
                className="absolute top-full left-0 right-0 mt-2 bg-surface border border-text-main/10 rounded-2xl shadow-2xl overflow-hidden z-50"
              >
                <div className="p-2">
                  {searchResults.length > 0 ? (
                    <div className="max-h-[400px] overflow-y-auto custom-scrollbar">
                      {searchResults.map((result) => (
                        <button
                          key={result.id}
                          onClick={() => {
                            onPageChange(result.page);
                            setSearchQuery('');
                          }}
                          className="w-full text-left p-4 rounded-xl hover:bg-text-main/5 transition-colors group"
                        >
                          <div className="flex items-center justify-between mb-1">
                            <span className="text-xs font-bold uppercase tracking-widest text-accent-blue">{result.category}</span>
                            <span className="text-[10px] px-2 py-0.5 rounded-full bg-text-main/5 text-text-muted uppercase">{result.type}</span>
                          </div>
                          <h4 className="text-sm font-semibold text-text-main group-hover:text-accent-blue transition-colors">{result.title}</h4>
                          <p className="text-xs text-text-muted line-clamp-1 mt-1">{result.description}</p>
                        </button>
                      ))}
                    </div>
                  ) : (
                    <div className="p-8 text-center">
                      <Search className="w-8 h-8 text-text-muted/20 mx-auto mb-3" />
                      <p className="text-sm text-text-muted">No results found for "{searchQuery}"</p>
                    </div>
                  )}
                </div>
                <div className="bg-text-main/5 p-3 border-t border-text-main/10 flex justify-between items-center">
                  <span className="text-[10px] text-text-muted">Showing {searchResults.length} results</span>
                  <button className="text-[10px] text-accent-blue font-bold hover:underline">View all results</button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <nav className="hidden lg:flex items-center gap-8">
          {navItems.map((item) => (
            <button
              key={item.page}
              onClick={() => onPageChange(item.page)}
              className={`text-sm font-medium transition-colors hover:text-accent-blue ${currentPage === item.page ? 'text-accent-blue' : 'text-text-muted'}`}
            >
              {item.label}
            </button>
          ))}
          
          <button 
            onClick={toggleTheme}
            className="p-2 text-text-muted hover:text-accent-blue transition-colors"
            aria-label="Toggle theme"
          >
            {isDark ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
          </button>

          <Button variant="primary" className="py-2 px-6 text-sm" onClick={() => onPageChange('audit')}>
            Architecture Audit
          </Button>
        </nav>

        <div className="flex items-center gap-2 lg:hidden">
          <AnimatePresence mode="wait">
            {!isSearchFocused ? (
              <motion.div
                key="actions"
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 10 }}
                className="flex items-center gap-1"
              >
                <button 
                  onClick={() => setIsSearchFocused(true)}
                  className="p-2 text-text-muted hover:text-accent-blue transition-colors"
                  aria-label="Search"
                >
                  <Search className="w-5 h-5" />
                </button>
                
                <button 
                  onClick={toggleTheme}
                  className="p-2 text-text-muted hover:text-accent-blue transition-colors"
                  aria-label="Toggle theme"
                >
                  {isDark ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
                </button>
                <button 
                  className="p-2 text-text-muted" 
                  onClick={() => setIsMenuOpen(!isMenuOpen)}
                  aria-label="Menu"
                >
                  {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
                </button>
              </motion.div>
            ) : (
              <motion.div
                key="search-active"
                initial={{ opacity: 0, width: 0 }}
                animate={{ opacity: 1, width: 'auto' }}
                exit={{ opacity: 0, width: 0 }}
                className="flex items-center gap-2 bg-text-main/5 border border-text-main/10 rounded-full px-3 py-1.5 ml-2"
              >
                <Search className="w-4 h-4 text-accent-blue flex-shrink-0" />
                <input 
                  autoFocus
                  type="text"
                  placeholder="Search..."
                  className="bg-transparent border-none outline-none text-sm w-32 sm:w-48 text-text-main"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  onBlur={() => {
                    if (!searchQuery) setIsSearchFocused(false);
                  }}
                />
                <button 
                  onClick={() => {
                    setSearchQuery('');
                    setIsSearchFocused(false);
                  }}
                  className="text-text-muted hover:text-text-main"
                >
                  <X className="w-4 h-4" />
                </button>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Mobile Search Results Overlay */}
          <AnimatePresence>
            {isSearchFocused && searchQuery && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 10 }}
                className="absolute top-full left-4 right-4 mt-4 bg-surface border border-text-main/10 rounded-2xl shadow-2xl overflow-hidden z-[60] max-h-[70vh] flex flex-col"
              >
                <div className="overflow-y-auto p-2">
                  {searchResults.length > 0 ? (
                    searchResults.map((result) => (
                      <button
                        key={result.id}
                        onClick={() => {
                          onPageChange(result.page);
                          setSearchQuery('');
                          setIsSearchFocused(false);
                        }}
                        className="w-full text-left p-4 rounded-xl hover:bg-text-main/5 transition-colors group"
                      >
                        <div className="flex items-center justify-between mb-1">
                          <span className="text-[10px] font-bold uppercase tracking-widest text-accent-blue">{result.category}</span>
                          <span className="text-[10px] px-2 py-0.5 rounded-full bg-text-main/5 text-text-muted uppercase">{result.type}</span>
                        </div>
                        <h4 className="text-sm font-semibold text-text-main">{result.title}</h4>
                      </button>
                    ))
                  ) : (
                    <div className="p-8 text-center text-sm text-text-muted">No results found</div>
                  )}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      <AnimatePresence>
        {isMenuOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsMenuOpen(false)}
              className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40 lg:hidden"
            />
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed top-0 right-0 bottom-0 w-[85%] max-w-sm bg-surface border-l border-text-main/10 p-8 z-50 lg:hidden flex flex-col"
            >
              <div className="flex items-center justify-between mb-12">
                <div className="flex items-center gap-2">
                  <Layers className="w-6 h-6 text-accent-blue" />
                  <span className="text-xl font-display font-bold tracking-tighter">KRITVIA</span>
                </div>
                <button 
                  onClick={() => setIsMenuOpen(false)}
                  className="p-2 text-text-muted hover:text-text-main transition-colors"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>

              <div className="flex flex-col gap-8">
                {navItems.map((item, index) => (
                  <motion.button
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                    key={item.page}
                    onClick={() => { onPageChange(item.page); setIsMenuOpen(false); }}
                    className={`text-2xl font-display font-bold text-left transition-colors ${currentPage === item.page ? 'text-accent-blue' : 'text-text-main hover:text-accent-blue'}`}
                  >
                    {item.label}
                  </motion.button>
                ))}
              </div>

              <div className="mt-auto pt-8 border-t border-text-main/10">
                <Button 
                  variant="primary" 
                  className="w-full py-4" 
                  onClick={() => { onPageChange('audit'); setIsMenuOpen(false); }}
                >
                  Architecture Audit
                </Button>
                <div className="flex justify-center gap-6 mt-8">
                  <button className="text-text-muted hover:text-accent-blue transition-colors">
                    <Linkedin className="w-6 h-6" />
                  </button>
                  <button className="text-text-muted hover:text-accent-blue transition-colors">
                    <Mail className="w-6 h-6" />
                  </button>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </header>
  );
};

export const Footer = ({ onPageChange }: { onPageChange: (p: Page) => void }) => (
  <footer className="bg-surface pt-24 pb-12 border-t border-text-main/5">
    <div className="container-custom">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-20">
        <div className="col-span-1 lg:col-span-1">
          <div className="flex items-center gap-2 mb-6">
            <Layers className="w-6 h-6 text-accent-blue" />
            <span className="text-xl font-display font-bold tracking-tighter">KRITVIA</span>
          </div>
          <p className="text-sm mb-8">
            Architecting high-complexity digital ecosystems for enterprise-scale transformation.
          </p>
          <div className="flex gap-4">
            <button className="p-2 bg-text-main/5 rounded-lg hover:bg-text-main/10 transition-colors">
              <Linkedin className="w-5 h-5" />
            </button>
            <button className="p-2 bg-text-main/5 rounded-lg hover:bg-text-main/10 transition-colors">
              <Mail className="w-5 h-5" />
            </button>
          </div>
        </div>

        <div>
          <h4 className="font-display font-bold text-sm uppercase tracking-widest mb-8">Capabilities</h4>
          <ul className="space-y-4 text-sm text-text-muted">
            <li><button onClick={() => onPageChange('solutions')} className="hover:text-text-main transition-colors">Cloud & DevOps</button></li>
            <li><button onClick={() => onPageChange('solutions')} className="hover:text-text-main transition-colors">CRM Architecture</button></li>
            <li><button onClick={() => onPageChange('solutions')} className="hover:text-text-main transition-colors">Data Engineering</button></li>
            <li><button onClick={() => onPageChange('solutions')} className="hover:text-text-main transition-colors">SaaS Development</button></li>
          </ul>
        </div>

        <div>
          <h4 className="font-display font-bold text-sm uppercase tracking-widest mb-8">Company</h4>
          <ul className="space-y-4 text-sm text-text-muted">
            <li><button onClick={() => onPageChange('about')} className="hover:text-text-main transition-colors">Our Mission</button></li>
            <li><button onClick={() => onPageChange('methodology')} className="hover:text-text-main transition-colors">Methodology</button></li>
            <li><button onClick={() => onPageChange('trust')} className="hover:text-text-main transition-colors">Trust & Governance</button></li>
            <li><button onClick={() => onPageChange('contact')} className="hover:text-text-main transition-colors">Contact</button></li>
          </ul>
        </div>

        <div>
          <h4 className="font-display font-bold text-sm uppercase tracking-widest mb-8">Newsletter</h4>
          <p className="text-sm mb-6 text-text-muted">Insights on ecosystem architecture delivered monthly.</p>
          <div className="flex gap-2">
            <input 
              type="email" 
              placeholder="Email address" 
              className="bg-text-main/5 border border-text-main/10 rounded-lg px-4 py-2 text-sm focus:outline-none focus:border-accent-blue w-full text-text-main"
            />
            <button className="p-2 bg-accent-blue rounded-lg">
              <ArrowRight className="w-5 h-5 text-white" />
            </button>
          </div>
        </div>
      </div>

      <div className="pt-8 border-t border-text-main/5 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-text-muted">
        <p>© 2026 Kritvia Architecture Group. All rights reserved.</p>
        <div className="flex gap-8">
          <a href="#" className="hover:text-text-main transition-colors">Privacy Policy</a>
          <a href="#" className="hover:text-text-main transition-colors">Terms of Service</a>
          <a href="#" className="hover:text-white transition-colors">SLA</a>
        </div>
      </div>
    </div>
  </footer>
);

// --- Specialized Components ---

export const MetricBlock = ({ label, value, suffix = "" }: { label: string, value: string, suffix?: string }) => {
  const ref = React.useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [displayValue, setDisplayValue] = useState(0);
  const numericValue = parseFloat(value) || 0;
  const isFloat = value.includes('.');

  useEffect(() => {
    if (isInView) {
      const controls = animate(0, numericValue, {
        duration: 2,
        ease: "easeOut",
        onUpdate: (latest) => {
          setDisplayValue(isFloat ? parseFloat(latest.toFixed(1)) : Math.round(latest));
        }
      });
      return () => controls.stop();
    }
  }, [isInView, numericValue, isFloat]);

  return (
    <div ref={ref} className="text-center">
      <div className="text-4xl md:text-5xl font-display font-bold gradient-text mb-2">
        {displayValue}{suffix}
      </div>
      <div className="text-sm font-medium uppercase tracking-widest text-zinc-500">
        {label}
      </div>
    </div>
  );
};

export const FrameworkStep = ({ 
  number, 
  title, 
  content, 
  isOpen, 
  onToggle 
}: { 
  number: string, 
  title: string, 
  content: string, 
  isOpen: boolean, 
  onToggle: () => void,
  key?: React.Key;
}) => (
  <div className={`relative border-b border-white/10 py-8 transition-all duration-500 ${isOpen ? 'opacity-100' : 'opacity-60'}`}>
    {/* Active Indicator Line */}
    <motion.div 
      initial={false}
      animate={{ height: isOpen ? '100%' : '0%' }}
      className="absolute left-0 top-0 w-1 bg-accent-blue z-10"
      transition={{ duration: 0.5, ease: "easeInOut" }}
    />
    
    <button 
      onClick={onToggle}
      className="w-full flex items-center justify-between text-left group px-4"
    >
      <div className="flex items-center gap-8">
        <span className={`text-2xl font-display font-bold transition-colors duration-500 ${isOpen ? 'text-accent-blue' : 'text-accent-blue/40'}`}>{number}</span>
        <h3 className={`text-2xl md:text-3xl transition-all duration-500 ${isOpen ? 'text-text-main translate-x-2' : 'group-hover:text-accent-blue'}`}>{title}</h3>
      </div>
      <div className={`w-10 h-10 rounded-full border flex items-center justify-center transition-all duration-500 ${isOpen ? 'bg-accent-blue border-accent-blue text-white rotate-90' : 'border-text-main/10 text-text-muted group-hover:border-accent-blue group-hover:text-accent-blue'}`}>
        {isOpen ? <ArrowRight className="w-5 h-5" /> : <ChevronRight className="w-5 h-5" />}
      </div>
    </button>
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ height: 0, opacity: 0, y: -10 }}
          animate={{ height: 'auto', opacity: 1, y: 0 }}
          exit={{ height: 0, opacity: 0, y: -10 }}
          transition={{ duration: 0.5, ease: [0.04, 0.62, 0.23, 0.98] }}
          className="overflow-hidden"
        >
          <div className="pt-6 pl-20 max-w-2xl">
            <p className="text-text-muted text-lg leading-relaxed">{content}</p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  </div>
);
