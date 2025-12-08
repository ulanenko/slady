'use client';

import { useState, useCallback } from 'react';
import STLGenerator from '../components/STLGenerator';
import STLPreview from '../components/STLPreview';
import ParameterControls from '../components/ParameterControls';
import LanguageSwitcher from '../components/LanguageSwitcher';
import Link from 'next/link';
import { useLanguage } from '@/lib/i18n/LanguageContext';

export interface ModelParams {
  targetSize: number;
  thickness: number;
  borderWidth: number;
  showText: boolean;
  circleRad: number;
  circleSpacing: number;
  waistPos: number;
  waistCurve: number;
}

const defaultParams: ModelParams = {
  targetSize: 43,
  thickness: 2,
  borderWidth: 6,
  showText: true,
  circleRad: 5,
  circleSpacing: 4,
  waistPos: 0.60,
  waistCurve: 500,
};

export default function GeneratorPage() {
  const { t } = useLanguage();
  const [params, setParams] = useState<ModelParams>(defaultParams);
  const [stlData, setStlData] = useState<ArrayBuffer | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleParamChange = useCallback(<K extends keyof ModelParams>(key: K, value: ModelParams[K]) => {
    setParams(prev => ({ ...prev, [key]: value }));
  }, []);

  const handleSTLGenerated = useCallback((data: ArrayBuffer) => {
    setStlData(data);
    setError(null);
  }, []);

  const handleError = useCallback((err: string) => {
    setError(err);
    setStlData(null);
  }, []);

  // Calculate dimensions for display
  const refSize = 28;
  const refLength = 168;
  const refToe = 64;
  const stepLength = 6.3333;
  const stepToe = 2.4;
  const sizeDiff = params.targetSize - refSize;
  const totalLength = refLength + (sizeDiff * stepLength);
  const toeWidth = refToe + (sizeDiff * stepToe);

  return (
    <main className="min-h-screen bg-gradient-to-b from-cream-50 to-cream-100">
      {/* Language Switcher - Fixed Position */}
      <div className="fixed top-4 right-4 z-50">
        <LanguageSwitcher />
      </div>

      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* Header */}
        <header className="mb-8">
          <Link 
            href="/" 
            className="inline-flex items-center gap-2 text-slate-500 hover:text-terracotta-600 transition-colors mb-6 group"
          >
            <svg className="w-5 h-5 group-hover:-translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
            {t('generatorPage.backToHome')}
          </Link>
          <div className="flex items-center gap-4 mb-3">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-terracotta-400 to-terracotta-600 flex items-center justify-center shadow-lg shadow-terracotta-500/20">
              <svg className="w-7 h-7 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
              </svg>
            </div>
            <div>
              <h1 className="text-3xl md:text-4xl font-bold text-slate-800">
                {t('generatorPage.title')}
              </h1>
              <p className="text-slate-500 mt-1">
                {t('generatorPage.subtitle')}
              </p>
            </div>
          </div>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Left Panel - Controls */}
          <aside className="lg:col-span-4 xl:col-span-3 space-y-6">
            <ParameterControls
              params={params}
              onChange={handleParamChange}
            />
            
            <STLGenerator
              params={params}
              onGenerated={handleSTLGenerated}
              onError={handleError}
              isGenerating={isGenerating}
              setIsGenerating={setIsGenerating}
            />

            {error && (
              <div className="bg-red-50 border border-red-200 rounded-2xl p-4">
                <div className="flex items-center gap-2 text-red-600">
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <span className="font-medium">{t('generatorPage.generationError')}</span>
                </div>
                <p className="mt-2 text-sm text-red-500">{error}</p>
              </div>
            )}
          </aside>

          {/* Right Panel - 3D Preview */}
          <section className="lg:col-span-8 xl:col-span-9">
            <div className="bg-white rounded-3xl shadow-xl shadow-slate-900/5 border border-cream-200 overflow-hidden">
              <div className="px-6 py-4 border-b border-cream-200 flex items-center justify-between bg-cream-50">
                <h2 className="font-semibold text-slate-700">{t('generatorPage.preview')}</h2>
                <div className="flex items-center gap-2 text-sm text-slate-500">
                  <span className={`w-2 h-2 rounded-full ${stlData ? 'bg-sage-500' : 'bg-slate-300'}`}></span>
                  {stlData ? t('generatorPage.modelLoaded') : t('generatorPage.waitingGeneration')}
                </div>
              </div>
              <div className="aspect-[4/3] md:aspect-[16/10]">
                <STLPreview stlData={stlData} isGenerating={isGenerating} />
              </div>
            </div>
            
            {/* Info Cards */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-6">
              <div className="bg-white rounded-2xl p-4 border border-cream-200 shadow-sm">
                <div className="text-terracotta-500 text-2xl font-bold">
                  {params.targetSize - 1}-{params.targetSize + 1}
                </div>
                <div className="text-slate-500 text-sm mt-1">{t('generatorPage.sizeEU')}</div>
              </div>
              <div className="bg-white rounded-2xl p-4 border border-cream-200 shadow-sm">
                <div className="text-terracotta-500 text-2xl font-bold">{totalLength.toFixed(0)}</div>
                <div className="text-slate-500 text-sm mt-1">{t('generatorPage.lengthMM')}</div>
              </div>
              <div className="bg-white rounded-2xl p-4 border border-cream-200 shadow-sm">
                <div className="text-terracotta-500 text-2xl font-bold">{toeWidth.toFixed(0)}</div>
                <div className="text-slate-500 text-sm mt-1">{t('generatorPage.toeWidthMM')}</div>
              </div>
              <div className="bg-white rounded-2xl p-4 border border-cream-200 shadow-sm">
                <div className="text-terracotta-500 text-2xl font-bold">
                  {stlData ? (stlData.byteLength / 1024).toFixed(1) : '—'}
                </div>
                <div className="text-slate-500 text-sm mt-1">{t('generatorPage.fileSizeKB')}</div>
              </div>
            </div>
          </section>
        </div>

        {/* Footer */}
        <footer className="mt-16 pt-8 border-t border-cream-200 text-center text-slate-400 text-sm">
          <p>{t('generatorPage.footerText')}</p>
        </footer>
      </div>
    </main>
  );
}
