import React from 'react';
import { 
  CheckCircle2, 
  XCircle, 
  Lightbulb, 
  Info,
  ChevronRight,
  Leaf,
  MapPin,
  Star,
  RefreshCw,
  Trash2
} from 'lucide-react';
import { WasteAnalysis, Language } from '../types';
import { CATEGORY_COLORS, CATEGORY_ICONS } from '../constants';

interface ResultCardProps {
  analysis: WasteAnalysis;
  imageUrl?: string;
  onClear: () => void;
  lang: Language;
}

export const ResultCard: React.FC<ResultCardProps> = ({ analysis, imageUrl, onClear, lang }) => {
  const { category, confidence, reasoning, disposalMethod, dos, donts, ecoTip, ecoScore, nearbyDropOff, clarificationQuestion } = analysis;

  const getEcoScoreColor = (score: number) => {
    if (score >= 8) return 'text-emerald-500';
    if (score >= 5) return 'text-amber-500';
    return 'text-rose-500';
  };

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-8 duration-700">
      <div className="flex items-center justify-between">
        <h2 className="text-3xl font-black text-slate-900 tracking-tight">Analysis Report</h2>
        <button 
          onClick={onClear}
          className="flex items-center gap-2 px-6 py-2.5 bg-white border border-slate-200 rounded-full text-sm font-bold text-slate-600 hover:bg-slate-50 transition-all shadow-sm"
        >
          <RefreshCw className="w-4 h-4" /> Reset
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Main Dashboard Panel */}
        <div className="lg:col-span-8 space-y-8">
          <div className="bg-white rounded-[2rem] shadow-2xl shadow-slate-200/50 border border-slate-100 overflow-hidden">
            <div className={`p-10 flex flex-col md:flex-row gap-10 items-center ${CATEGORY_COLORS[category]}`}>
              {imageUrl ? (
                <div className="w-48 h-48 rounded-3xl overflow-hidden shadow-2xl flex-shrink-0 bg-white border-8 border-white/20">
                  <img src={imageUrl} alt="Analyzed item" className="w-full h-full object-cover" />
                </div>
              ) : (
                /* Add missing Trash2 icon from lucide-react */
                <div className="w-48 h-48 rounded-3xl bg-white/20 backdrop-blur-md flex items-center justify-center flex-shrink-0">
                   <Trash2 className="w-20 h-20 text-white opacity-80" />
                </div>
              )}
              <div className="flex-1 text-center md:text-left space-y-4">
                <div className="flex flex-wrap justify-center md:justify-start gap-3">
                  <span className="inline-flex items-center gap-2 px-6 py-2 bg-white text-slate-900 rounded-full text-xs font-black uppercase tracking-widest shadow-sm">
                    {CATEGORY_ICONS[category]}
                    {category.split('(')[0]}
                  </span>
                  <span className="inline-flex items-center gap-2 px-6 py-2 bg-black/20 text-white rounded-full text-xs font-bold backdrop-blur-md">
                    {confidence}% Accurate
                  </span>
                </div>
                <h3 className="text-4xl font-black leading-tight tracking-tighter">
                  {lang === 'hi' ? 'पहचान हो गई!' : 'Identified!'}
                </h3>
                <p className="text-lg opacity-90 font-medium leading-relaxed max-w-2xl">
                  {reasoning}
                </p>
              </div>
            </div>

            <div className="p-10">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                <div className="space-y-6">
                  <h4 className="text-xl font-black text-slate-800 flex items-center gap-3">
                    <span className="w-8 h-8 rounded-lg bg-emerald-100 text-emerald-600 flex items-center justify-center">
                      <ChevronRight className="w-5 h-5" />
                    </span>
                    {lang === 'hi' ? 'निस्तारण विधि' : 'Disposal Steps'}
                  </h4>
                  <div className="space-y-4">
                    {disposalMethod.map((step, i) => (
                      <div key={i} className="flex gap-4 group">
                        <span className="flex-shrink-0 w-6 h-6 rounded-full border-2 border-slate-200 text-slate-400 flex items-center justify-center text-[10px] font-black group-hover:border-emerald-500 group-hover:text-emerald-500 transition-colors">
                          0{i + 1}
                        </span>
                        <p className="text-slate-600 font-semibold leading-relaxed">{step}</p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="space-y-6">
                  <div className="p-8 bg-slate-50 rounded-3xl border border-slate-100 space-y-4">
                    <h4 className="text-sm font-black text-slate-400 uppercase tracking-[0.2em]">{lang === 'hi' ? 'निकटतम ड्रॉप-ऑफ' : 'Nearby Drop-off'}</h4>
                    <div className="flex gap-4">
                      <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center shadow-sm flex-shrink-0">
                        <MapPin className="w-6 h-6 text-indigo-500" />
                      </div>
                      <p className="text-slate-800 font-bold leading-snug">{nearbyDropOff}</p>
                    </div>
                  </div>
                  
                  <div className="p-8 bg-emerald-50 rounded-3xl border border-emerald-100 space-y-4">
                    <h4 className="text-sm font-black text-emerald-400 uppercase tracking-[0.2em]">{lang === 'hi' ? 'पारिस्थितिकी सुझाव' : 'Eco Tip'}</h4>
                    <div className="flex gap-4">
                      <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center shadow-sm flex-shrink-0">
                        <Star className="w-6 h-6 text-emerald-500" />
                      </div>
                      <p className="text-emerald-900 font-bold italic leading-snug">"{ecoTip}"</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Side Stats Panel */}
        <div className="lg:col-span-4 space-y-8">
          <div className="bg-white p-8 rounded-[2.5rem] shadow-xl shadow-slate-200/50 border border-slate-100 flex flex-col items-center text-center">
            <h4 className="text-xs font-black text-slate-400 uppercase tracking-widest mb-6">Sustainability Score</h4>
            <div className="relative w-40 h-40 flex items-center justify-center mb-6">
              <svg className="w-full h-full -rotate-90">
                <circle cx="80" cy="80" r="70" fill="transparent" stroke="currentColor" strokeWidth="12" className="text-slate-100" />
                <circle 
                  cx="80" cy="80" r="70" fill="transparent" stroke="currentColor" strokeWidth="12" 
                  strokeDasharray={440}
                  strokeDashoffset={440 - (440 * ecoScore) / 10}
                  strokeLinecap="round"
                  className={getEcoScoreColor(ecoScore)} 
                />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className={`text-5xl font-black ${getEcoScoreColor(ecoScore)}`}>{ecoScore}</span>
                <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Points</span>
              </div>
            </div>
            <p className="text-slate-500 text-sm font-medium px-4">
              {ecoScore >= 8 ? 'Excellent! This item is highly recyclable or safe to compost.' : 'Try to find a more sustainable alternative for this item.'}
            </p>
          </div>

          <div className="bg-slate-900 p-8 rounded-[2.5rem] text-white shadow-2xl shadow-slate-900/30 space-y-6">
             <div>
              <h4 className="text-[10px] font-black text-white/40 uppercase tracking-[0.3em] mb-4">Proper Care</h4>
              <div className="space-y-3">
                {dos.slice(0, 2).map((item, i) => (
                  <div key={i} className="flex gap-3 items-start">
                    <div className="w-5 h-5 bg-emerald-500/20 text-emerald-400 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                      <CheckCircle2 className="w-3 h-3" />
                    </div>
                    <span className="text-sm font-medium text-white/80">{item}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="pt-4 border-t border-white/10">
               <h4 className="text-[10px] font-black text-white/40 uppercase tracking-[0.3em] mb-4">Prohibited</h4>
               <div className="space-y-3">
                {donts.slice(0, 2).map((item, i) => (
                  <div key={i} className="flex gap-3 items-start">
                    <div className="w-5 h-5 bg-rose-500/20 text-rose-400 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                      <XCircle className="w-3 h-3" />
                    </div>
                    <span className="text-sm font-medium text-white/80">{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};