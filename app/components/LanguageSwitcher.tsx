'use client';

import { useState } from 'react';
import { useLanguage } from '@/lib/i18n/LanguageContext';
import { Language } from '@/lib/i18n';

export default function LanguageSwitcher() {
  const { language, setLanguage, availableLanguages } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);

  const currentLang = availableLanguages[language];
  const otherLanguages = (Object.entries(availableLanguages) as [Language, typeof currentLang][])
    .filter(([code]) => code !== language);

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 px-4 py-2 rounded-xl bg-white/80 hover:bg-white border border-cream-200 shadow-sm transition-all duration-200"
        aria-label="Change language"
      >
        <span className="text-sm font-medium text-slate-700">{currentLang.nativeName}</span>
        <svg 
          className={`w-4 h-4 text-slate-400 transition-transform ${isOpen ? 'rotate-180' : ''}`} 
          fill="none" 
          viewBox="0 0 24 24" 
          stroke="currentColor"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </button>

      {isOpen && (
        <>
          {/* Backdrop */}
          <div 
            className="fixed inset-0 z-10" 
            onClick={() => setIsOpen(false)}
          />
          
          {/* Dropdown */}
          <div className="absolute top-full right-0 mt-2 py-2 bg-white rounded-xl border border-cream-200 shadow-lg z-20 min-w-[140px]">
            {otherLanguages.map(([code, lang]) => (
              <button
                key={code}
                onClick={() => {
                  setLanguage(code);
                  setIsOpen(false);
                }}
                className="w-full flex items-center gap-2 px-4 py-2.5 hover:bg-cream-50 transition-colors text-left"
              >
                <span className="text-sm font-medium text-slate-700">{lang.nativeName}</span>
              </button>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
