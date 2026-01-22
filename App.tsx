
import React, { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { UploadZone } from './components/UploadZone';
import { ResultCard } from './components/ResultCard';
import { analyzeWaste } from './services/geminiService';
import { WasteAnalysis, HistoryItem, Language } from './types';
import { 
  Search, 
  Loader2, 
  AlertCircle, 
  Leaf, 
  History, 
  Globe, 
  Lightbulb,
  Clock,
  Trash,
  Recycle,
  Sparkles,
  ArrowRight,
  ShieldCheck,
  ImageOff,
  Languages
} from 'lucide-react';
import { ECO_FACTS, CATEGORY_IMAGES } from './constants';

const App: React.FC = () => {
  const [analysis, setAnalysis] = useState<WasteAnalysis | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [currentImage, setCurrentImage] = useState<string | undefined>(undefined);
  const [history, setHistory] = useState<HistoryItem[]>([]);
  const [language, setLanguage] = useState<Language>('en');
  const [factIndex, setFactIndex] = useState(0);

  useEffect(() => {
    const saved = localStorage.getItem('waste_history');
    if (saved) setHistory(JSON.parse(saved));
    
    const interval = setInterval(() => {
      setFactIndex(prev => (prev + 1) % ECO_FACTS.length);
    }, 8000);
    return () => clearInterval(interval);
  }, []);

  const saveToHistory = (itemName: string, result: WasteAnalysis, img?: string) => {
    const newItem: HistoryItem = {
      id: Date.now().toString(),
      timestamp: Date.now(),
      itemName,
      category: result.category,
      analysis: result,
      imageUrl: img
    };
    const updated = [newItem, ...history].slice(0, 10);
    setHistory(updated);
    localStorage.setItem('waste_history', JSON.stringify(updated));
  };

  const handleAnalysis = async (input: string | { data: string; mimeType: string }) => {
    setIsLoading(true);
    setError(null);
    try {
      const result = await analyzeWaste(input, language);
      const name = typeof input === 'string' ? input : 'Scanned Waste';
      const imgData = typeof input !== 'string' ? `data:${input.mimeType};base64,${input.data}` : undefined;
      
      setAnalysis(result);
      setCurrentImage(imgData);
      saveToHistory(name, result, imgData);
    } catch (err: any) {
      setError(err.message || 'Analysis failed. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const clearHistory = () => {
    setHistory([]);
    localStorage.removeItem('waste_history');
  };

  return (
    <div className="min-h-screen bg-[#fcfdfe] flex flex-col font-sans selection:bg-emerald-100 selection:text-emerald-900">
      
      {!analysis ? (
        <>
          {/* Immersive Hero Section */}
          <section className="hero-gradient relative pt-32 pb-48 px-4 flex flex-col items-center justify-center text-center overflow-hidden">
            {/* Animated Language Switcher */}
            <div className="absolute top-8 right-8 z-50">
              <div className="bg-black/20 backdrop-blur-xl border border-white/10 p-1.5 rounded-2xl flex items-center gap-1 shadow-2xl">
                <div className="flex items-center gap-2 px-3 mr-2 border-r border-white/10">
                   <Languages className="w-4 h-4 text-emerald-400" />
                </div>
                <button 
                  onClick={() => setLanguage('en')} 
                  className={`relative px-4 py-1.5 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all duration-300 ${
                    language === 'en' ? 'bg-white text-slate-900 shadow-lg' : 'text-white/60 hover:text-white hover:bg-white/5'
                  }`}
                >
                  English
                </button>
                <button 
                  onClick={() => setLanguage('hi')} 
                  className={`relative px-4 py-1.5 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all duration-300 ${
                    language === 'hi' ? 'bg-white text-slate-900 shadow-lg' : 'text-white/60 hover:text-white hover:bg-white/5'
                  }`}
                >
                  हिन्दी
                </button>
              </div>
            </div>

            {/* Background blobs for depth */}
            <div className="absolute top-0 left-1/4 w-96 h-96 bg-emerald-500/20 blur-[120px] rounded-full -translate-y-1/2"></div>
            <div className="absolute bottom-0 right-1/4 w-64 h-64 bg-blue-500/10 blur-[100px] rounded-full translate-y-1/2"></div>

            <div className="relative z-10 max-w-4xl space-y-8">
              <div className="inline-flex items-center gap-2 px-6 py-2 bg-emerald-500/20 backdrop-blur-md rounded-full border border-emerald-500/30 text-emerald-400 text-[10px] font-black uppercase tracking-[0.3em] mb-4">
                <Sparkles className="w-3 h-3" />
                Next-Gen Waste Analysis
              </div>
              <h1 className="text-6xl md:text-8xl font-black text-white leading-[0.9] tracking-tighter">
                Sort <span className="text-emerald-400">Smart.</span><br/>
                Live <span className="underline decoration-emerald-500/50 text-white">Clean.</span>
              </h1>
              <p className="text-slate-200 text-xl md:text-2xl font-medium max-w-2xl mx-auto leading-relaxed drop-shadow-sm">
                India's most advanced AI segregation assistant. Identify any waste instantly using text or vision.
              </p>

              <form 
                onSubmit={(e) => { e.preventDefault(); handleAnalysis(searchQuery); }}
                className="relative max-w-2xl mx-auto mt-12 scale-110 md:scale-125 group"
              >
                <input 
                  type="text"
                  placeholder={language === 'hi' ? 'आप क्या फेंक रहे हैं?' : 'What are you disposing?'}
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full h-16 pl-14 pr-6 rounded-2xl glass text-slate-900 placeholder-slate-400 outline-none transition-all text-lg font-bold shadow-2xl focus:ring-4 focus:ring-emerald-500/20 border-white/50"
                />
                <Search className="absolute left-5 top-1/2 -translate-y-1/2 w-6 h-6 text-slate-400 group-focus-within:text-emerald-500 transition-colors" />
                <button 
                  type="submit"
                  disabled={!searchQuery.trim() || isLoading}
                  className="absolute right-2 top-1/2 -translate-y-1/2 px-6 py-2 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl font-black text-xs uppercase tracking-widest shadow-lg transition-all active:scale-95 disabled:opacity-50"
                >
                  Analyze
                </button>
              </form>
            </div>
          </section>

          {/* Interactive Tools Container */}
          <main className="max-w-7xl mx-auto w-full px-4 -mt-24 relative z-20 space-y-24 pb-24">
            
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              {/* History Bar */}
              <div className="lg:col-span-3 space-y-6">
                <div className="bg-white p-8 rounded-[2rem] shadow-xl shadow-slate-200/50 border border-slate-100 flex flex-col min-h-[400px]">
                  <div className="flex items-center justify-between mb-8">
                    <h3 className="text-sm font-black text-slate-400 uppercase tracking-widest flex items-center gap-2">
                      <Clock className="w-4 h-4" /> Activity
                    </h3>
                    {history.length > 0 && (
                      <button onClick={clearHistory} className="text-[10px] font-black text-rose-500 uppercase hover:underline">Clear</button>
                    )}
                  </div>
                  <div className="flex-1 space-y-4 overflow-y-auto max-h-[500px] pr-2 scrollbar-thin">
                    {history.length === 0 ? (
                      <div className="h-full flex flex-col items-center justify-center text-center opacity-20 py-12">
                        <History className="w-12 h-12 mb-4" />
                        <p className="text-xs font-bold uppercase tracking-widest">No history</p>
                      </div>
                    ) : (
                      history.map((item) => (
                        <button 
                          key={item.id}
                          onClick={() => { setAnalysis(item.analysis); setCurrentImage(item.imageUrl); }}
                          className="w-full flex items-center gap-4 p-3 rounded-2xl hover:bg-slate-50 border border-transparent hover:border-slate-100 transition-all group"
                        >
                          <div className="w-10 h-10 rounded-xl bg-slate-100 flex-shrink-0 overflow-hidden">
                             {item.imageUrl ? <img src={item.imageUrl} className="w-full h-full object-cover" /> : <Search className="w-full h-full p-3 text-slate-300" />}
                          </div>
                          <div className="text-left overflow-hidden">
                            <p className="text-xs font-black text-slate-800 truncate uppercase">{item.itemName}</p>
                            <p className="text-[10px] text-emerald-500 font-bold tracking-tight">{item.category.split('(')[0].trim()}</p>
                          </div>
                        </button>
                      ))
                    )}
                  </div>
                </div>
              </div>

              {/* Upload Zone */}
              <div className="lg:col-span-9">
                <div className="bg-white p-4 rounded-[2.5rem] shadow-2xl shadow-slate-200/50 border border-slate-100">
                  <UploadZone 
                    isLoading={isLoading}
                    onImageSelected={(data, mimeType) => handleAnalysis({ data, mimeType })} 
                  />
                </div>
              </div>
            </div>

            {/* Visual Category Explorer */}
            <section className="space-y-12">
              <div className="text-center space-y-4">
                <h2 className="text-4xl font-black text-slate-900 tracking-tight">Know Your Bins</h2>
                <p className="text-slate-500 font-medium max-w-2xl mx-auto italic">Understanding India's 2016 SWM rules at a glance.</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {Object.entries(CATEGORY_IMAGES).map(([name, url]) => (
                  <CategoryCard key={name} name={name} url={url} />
                ))}
              </div>
            </section>

            {/* Facts Section */}
            <div className="bg-emerald-600 rounded-[3rem] p-12 text-white flex flex-col md:flex-row gap-12 items-center justify-between shadow-2xl shadow-emerald-200">
               <div className="space-y-6 max-w-xl text-center md:text-left">
                  <div className="w-16 h-16 bg-white/10 rounded-3xl flex items-center justify-center backdrop-blur-md">
                    <Lightbulb className="w-8 h-8 text-emerald-300" />
                  </div>
                  <h3 className="text-3xl font-black leading-tight">Environmental Intelligence</h3>
                  <p className="text-xl font-medium text-emerald-100 italic animate-in fade-in duration-500" key={factIndex}>
                    "{ECO_FACTS[factIndex]}"
                  </p>
               </div>
               <div className="flex flex-col gap-4 w-full md:w-auto">
                 <div className="bg-white/10 backdrop-blur-md p-6 rounded-3xl border border-white/20 flex items-center gap-4">
                    <ShieldCheck className="w-8 h-8 text-emerald-300" />
                    <div>
                      <p className="text-xs font-black uppercase tracking-widest text-emerald-200">Safe Disposal</p>
                      <p className="font-bold text-lg">100% SWM Compliant</p>
                    </div>
                 </div>
                 <div className="bg-white/10 backdrop-blur-md p-6 rounded-3xl border border-white/20 flex items-center gap-4">
                    <Recycle className="w-8 h-8 text-emerald-300" />
                    <div>
                      <p className="text-xs font-black uppercase tracking-widest text-emerald-200">Processing</p>
                      <p className="font-bold text-lg">Real-time Classification</p>
                    </div>
                 </div>
               </div>
            </div>
          </main>
        </>
      ) : (
        /* Result Page Header */
        <div className="flex-1 bg-white">
          <Header />
          <main className="max-w-7xl mx-auto w-full px-4 py-12">
            {isLoading ? (
              <div className="flex flex-col items-center justify-center py-48 text-center space-y-8">
                <div className="relative">
                  <div className="w-32 h-32 border-[12px] border-slate-100 border-t-emerald-500 rounded-full animate-spin"></div>
                  <Sparkles className="absolute inset-0 m-auto w-10 h-10 text-emerald-500 animate-pulse" />
                </div>
                <div>
                  <h3 className="text-3xl font-black text-slate-800 mb-2 tracking-tighter uppercase">Analyzing Pattern</h3>
                  <p className="text-slate-400 font-black text-xs uppercase tracking-[0.3em]">Cross-referencing SWM 2016 Guidelines...</p>
                </div>
              </div>
            ) : error ? (
              <div className="bg-rose-50 border-4 border-rose-100 rounded-[3rem] p-16 flex flex-col items-center text-center space-y-8">
                <AlertCircle className="w-24 h-24 text-rose-500" />
                <div className="space-y-4">
                  <h3 className="text-4xl font-black text-rose-900 tracking-tighter uppercase">System Failure</h3>
                  <p className="text-rose-700 text-xl font-medium max-w-lg">{error}</p>
                </div>
                <button onClick={() => setError(null)} className="px-12 py-4 bg-rose-600 text-white rounded-2xl font-black uppercase tracking-widest shadow-xl shadow-rose-200 transition-all hover:scale-105 active:scale-95">
                  Retry Operation
                </button>
              </div>
            ) : (
              <ResultCard 
                analysis={analysis} 
                imageUrl={currentImage}
                lang={language}
                onClear={() => { setAnalysis(null); setSearchQuery(''); }} 
              />
            )}
          </main>
        </div>
      )}

      {/* Modern Footer */}
      <footer className="py-20 border-t border-slate-100 bg-white">
        <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row justify-between items-center gap-12">
          <div className="space-y-4 text-center md:text-left">
            <div className="flex items-center justify-center md:justify-start gap-2">
              <Leaf className="w-8 h-8 text-emerald-500" />
              <span className="text-2xl font-black text-slate-900 tracking-tighter uppercase">Smart Waste</span>
            </div>
            <p className="text-slate-400 font-medium max-w-xs">Leading the digital revolution in Indian waste management.</p>
          </div>
          
          <div className="flex flex-wrap justify-center gap-12">
            <div>
              <h4 className="text-[10px] font-black text-slate-300 uppercase tracking-[0.3em] mb-4 text-center">Protocol</h4>
              <ul className="space-y-2 text-sm font-bold text-slate-500 text-center">
                <li>SWM RULES 2016</li>
                <li>GREEN CITIES</li>
                <li>ZERO LANDFILL</li>
              </ul>
            </div>
             <div>
              <h4 className="text-[10px] font-black text-slate-300 uppercase tracking-[0.3em] mb-4 text-center">Engine</h4>
              <ul className="space-y-2 text-sm font-bold text-slate-500 text-center">
                <li>GEMINI 3.0</li>
                <li>STABLE VISION</li>
                <li>AITR ACM</li>
              </ul>
            </div>
          </div>
          
          <div className="text-center md:text-right space-y-2">
            <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Developed by</p>
            <p className="text-lg font-black text-slate-900">AITR ACM HACKATHON</p>
            <div className="flex justify-center md:justify-end gap-2 mt-4">
               <div className="w-8 h-8 rounded-lg bg-slate-100 flex items-center justify-center"><Globe className="w-4 h-4 text-slate-400" /></div>
               <div className="w-8 h-8 rounded-lg bg-slate-100 flex items-center justify-center"><ShieldCheck className="w-4 h-4 text-slate-400" /></div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

const CategoryCard: React.FC<{ name: string; url: string }> = ({ name, url }) => {
  const [hasError, setHasError] = useState(false);

  return (
    <div className="group relative h-80 rounded-[2.5rem] overflow-hidden shadow-xl hover:shadow-2xl transition-all cursor-default bg-slate-100">
      {!hasError ? (
        <img 
          src={url} 
          alt={name} 
          onError={() => setHasError(true)}
          className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" 
        />
      ) : (
        <div className="absolute inset-0 w-full h-full flex flex-col items-center justify-center bg-slate-100 text-slate-300">
          <ImageOff className="w-12 h-12 mb-2" />
          <span className="text-[10px] font-black uppercase tracking-widest">Image Unavailable</span>
        </div>
      )}
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent p-8 flex flex-col justify-end">
         <span className="text-emerald-400 text-[10px] font-black uppercase tracking-[0.3em] mb-2">Rule Compliance</span>
         <h3 className="text-2xl font-black text-white">{name}</h3>
      </div>
    </div>
  );
};

export default App;
