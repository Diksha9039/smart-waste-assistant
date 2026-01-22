
import React from 'react';
import { Leaf } from 'lucide-react';

export const Header: React.FC = () => {
  return (
    <header className="bg-white border-b border-green-100 sticky top-0 z-10">
      <div className="max-w-4xl mx-auto px-4 h-16 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="bg-green-500 p-1.5 rounded-lg">
            <Leaf className="w-6 h-6 text-white" />
          </div>
          <h1 className="text-xl font-bold text-slate-800">Smart Waste Assistant</h1>
        </div>
        <div className="text-xs font-medium text-green-600 bg-green-50 px-2 py-1 rounded-full uppercase tracking-wider">
          India Context
        </div>
      </div>
    </header>
  );
};
