'use client';

import Link from 'next/link';
import { useState, useEffect } from 'react';
import { useLanguage } from '@/lib/i18n/LanguageContext';
import LanguageSwitcher from './components/LanguageSwitcher';

const sizeRanges = ['35-36', '37-38', '39-40', '40-42', '43-44', '45-46'];

const colorVariants = [
  { id: 'terracotta', color: '#de5a16', bgGradient: 'from-orange-50 to-amber-50' },
  { id: 'sage', color: '#6b8f71', bgGradient: 'from-green-50 to-emerald-50' },
  { id: 'pink', color: '#e8a4b8', bgGradient: 'from-pink-50 to-rose-50' },
];

export default function LandingPage() {
  const { t } = useLanguage();
  const [selectedSize, setSelectedSize] = useState('39-40');
  const [selectedPattern, setSelectedPattern] = useState('mesh');
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [activeColor, setActiveColor] = useState(0);

  // Auto-rotate carousel
  useEffect(() => {
    const interval = setInterval(() => {
      setActiveColor((prev) => (prev + 1) % colorVariants.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  const patternTypes = [
    { id: 'solid', name: t('generator.patternSolid') },
    { id: 'mesh', name: t('generator.patternMesh') },
  ];

  const faqs = [
    { question: t('faq.q1.question'), answer: t('faq.q1.answer') },
    { question: t('faq.q2.question'), answer: t('faq.q2.answer') },
    { question: t('faq.q3.question'), answer: t('faq.q3.answer') },
    { question: t('faq.q4.question'), answer: t('faq.q4.answer') },
  ];

  const benefits = [
    {
      icon: (
        <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707" />
        </svg>
      ),
      title: t('benefits.waterproof.title'),
      description: t('benefits.waterproof.description'),
    },
    {
      icon: (
        <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
        </svg>
      ),
      title: t('benefits.anatomical.title'),
      description: t('benefits.anatomical.description'),
    },
    {
      icon: (
        <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
        </svg>
      ),
      title: t('benefits.fastDrying.title'),
      description: t('benefits.fastDrying.description'),
    },
  ];

  return (
    <main className="landing-page min-h-screen">
      {/* Language Switcher - Fixed Position */}
      <div className="fixed top-4 right-4 z-50">
        <LanguageSwitcher />
      </div>

      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-cream-100 via-cream-50 to-sage-50"></div>
        <div className="absolute top-0 right-0 w-1/2 h-full opacity-30">
          <div className="absolute top-20 right-20 w-96 h-96 bg-sage-200 rounded-full blur-3xl"></div>
          <div className="absolute bottom-20 right-40 w-64 h-64 bg-terracotta-100 rounded-full blur-3xl"></div>
        </div>
        
        <div className="relative max-w-7xl mx-auto px-6 py-16 md:py-24">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-sage-100 rounded-full text-sage-700 text-sm font-medium">
                <span className="w-2 h-2 bg-sage-500 rounded-full animate-pulse"></span>
                {t('hero.badge')}
              </div>
              
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-slate-800 leading-tight">
                {t('hero.title')}
                <span className="block text-terracotta-600">{t('hero.titleHighlight')}</span>
              </h1>
              
              <p className="text-lg md:text-xl text-slate-600 max-w-xl leading-relaxed">
                {t('hero.description')}
                <span className="font-medium text-slate-700"> {t('hero.descriptionBold')}</span>
              </p>
              
              <Link 
                href="#generator"
                className="inline-flex items-center gap-3 px-8 py-4 bg-terracotta-500 hover:bg-terracotta-600 text-white font-semibold rounded-xl transition-all duration-300 shadow-lg shadow-terracotta-500/25 hover:shadow-terracotta-600/30 hover:-translate-y-0.5"
              >
                {t('hero.cta')}
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
              </svg>
              </Link>
            </div>
            
            <div className="relative">
              <div className="aspect-[4/3] rounded-3xl overflow-hidden shadow-2xl shadow-slate-900/10 bg-cream-100 border border-cream-200">
                <img 
                  src="/hero-image.png" 
                  alt={t('hero.heroImageAlt')} 
                  className="w-full h-full object-cover"
                />
              </div>
              {/* Decorative elements */}
              <div className="absolute -bottom-4 -right-4 w-24 h-24 bg-sage-200 rounded-2xl -z-10"></div>
              <div className="absolute -top-4 -left-4 w-16 h-16 bg-terracotta-100 rounded-xl -z-10"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-3xl md:text-4xl font-bold text-center text-slate-800 mb-4">
            {t('benefits.title')}
          </h2>
          <p className="text-center text-slate-500 mb-16 max-w-2xl mx-auto">
            {t('benefits.subtitle')}
          </p>
          
          <div className="grid md:grid-cols-3 gap-8">
            {benefits.map((benefit, index) => (
              <div
                key={index}
                className="group p-8 rounded-2xl bg-cream-50 hover:bg-cream-100 border border-cream-200 transition-all duration-300 hover:shadow-lg hover:-translate-y-1"
              >
                <div className="w-16 h-16 rounded-xl bg-sage-100 flex items-center justify-center text-sage-600 mb-6 group-hover:scale-110 transition-transform">
                  {benefit.icon}
                </div>
                <h3 className="text-xl font-semibold text-slate-800 mb-3">{benefit.title}</h3>
                <p className="text-slate-600 leading-relaxed">{benefit.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Color Showcase Section */}
      <section className="py-20 bg-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-3xl md:text-4xl font-bold text-center text-slate-800 mb-4">
            {t('colors.title')}
          </h2>
          <p className="text-center text-slate-500 mb-12 max-w-2xl mx-auto">
            {t('colors.subtitle')}
          </p>
          
          {/* Carousel */}
          <div className="relative max-w-4xl mx-auto">
            <div className="flex justify-center items-center gap-6 md:gap-10">
              {colorVariants.map((variant, index) => {
                const isActive = index === activeColor;
                const colorLabels = [t('colors.color1'), t('colors.color2'), t('colors.color3')];
                return (
                  <button
                    key={variant.id}
                    onClick={() => setActiveColor(index)}
                    className={`relative transition-all duration-500 ease-out ${
                      isActive 
                        ? 'scale-100 z-10' 
                        : 'scale-75 opacity-60 hover:opacity-80'
                    }`}
                  >
                    <div 
                      className={`w-40 h-56 md:w-56 md:h-80 rounded-3xl bg-gradient-to-b ${variant.bgGradient} p-4 md:p-6 shadow-lg transition-shadow duration-300 ${
                        isActive ? 'shadow-2xl' : ''
                      }`}
                    >
                      {/* Blocker SVG illustration */}
                      <svg 
                        viewBox="0 0 100 140" 
                        className="w-full h-full drop-shadow-md"
                        style={{ filter: isActive ? 'drop-shadow(0 4px 12px rgba(0,0,0,0.15))' : undefined }}
                      >
                        {/* Blocker shape */}
                        <path
                          d="M15 135 L15 60 Q15 20 50 15 Q85 20 85 60 L85 135 Q85 138 82 138 L18 138 Q15 138 15 135 Z"
                          fill={variant.color}
                          stroke={variant.color}
                          strokeWidth="2"
                        />
                        {/* Mesh pattern dots */}
                        <g fill="rgba(255,255,255,0.3)">
                          {[30, 50, 70].map(x => 
                            [45, 65, 85, 105].map(y => (
                              <circle key={`${x}-${y}`} cx={x} cy={y} r="3" />
                            ))
                          )}
                        </g>
                        {/* Hole at top */}
                        <ellipse cx="50" cy="25" rx="8" ry="4" fill="rgba(255,255,255,0.4)" />
                      </svg>
                    </div>
                    {isActive && (
                      <p className="text-center mt-4 text-slate-700 font-medium text-sm md:text-base">
                        {colorLabels[index]}
                      </p>
                    )}
                  </button>
                );
              })}
            </div>
            
            {/* Carousel indicators */}
            <div className="flex justify-center gap-2 mt-8">
              {colorVariants.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setActiveColor(index)}
                  className={`w-2 h-2 rounded-full transition-all duration-300 ${
                    index === activeColor 
                      ? 'w-8 bg-terracotta-500' 
                      : 'bg-cream-300 hover:bg-cream-400'
                  }`}
                  aria-label={`Color ${index + 1}`}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Generator Section */}
      <section id="generator" className="py-20 bg-gradient-to-b from-cream-50 to-white">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-3xl md:text-4xl font-bold text-center text-slate-800 mb-4">
            {t('generator.title')}
          </h2>
          <p className="text-center text-slate-500 mb-12">
            {t('generator.subtitle')}
          </p>

          <div className="max-w-4xl mx-auto">
            <div className="bg-white rounded-3xl shadow-xl shadow-slate-900/5 border border-cream-200 overflow-hidden">
              <div className="grid md:grid-cols-5 gap-0">
                {/* Controls */}
                <div className="md:col-span-3 p-8 space-y-8">
                  {/* Size Selection */}
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-4">
                      {t('generator.sizeLabel')}
                    </label>
                    <div className="flex flex-wrap gap-3">
                      {sizeRanges.map((size) => (
                        <button
                          key={size}
                          onClick={() => setSelectedSize(size)}
                          className={`px-5 py-2.5 rounded-full text-sm font-medium transition-all duration-200 ${
                            selectedSize === size
                              ? 'bg-sage-500 text-white shadow-md'
                              : 'bg-cream-100 text-slate-600 hover:bg-cream-200'
                          }`}
                        >
                          {size}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Pattern Selection */}
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-4">
                      {t('generator.patternLabel')}
                    </label>
                    <div className="flex flex-wrap gap-3">
                      {patternTypes.map((pattern) => (
                        <button
                          key={pattern.id}
                          onClick={() => setSelectedPattern(pattern.id)}
                          className={`px-5 py-2.5 rounded-full text-sm font-medium transition-all duration-200 ${
                            selectedPattern === pattern.id
                              ? 'bg-sage-500 text-white shadow-md'
                              : 'bg-cream-100 text-slate-600 hover:bg-cream-200'
                          }`}
                        >
                          {pattern.name}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* CTA Button */}
                  <Link
                    href="/generator"
                    className="w-full inline-flex items-center justify-center gap-3 px-8 py-4 bg-terracotta-500 hover:bg-terracotta-600 text-white font-semibold rounded-xl transition-all duration-300 shadow-lg shadow-terracotta-500/25 hover:shadow-terracotta-600/30"
                  >
                    {t('generator.cta')}
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                    </svg>
                  </Link>
                </div>

                {/* Preview */}
                <div className="md:col-span-2 bg-cream-100 flex items-center justify-center p-4 min-h-[300px]">
                  <img 
                    src="/blocker-preview.png" 
                    alt={t('generator.previewAlt')} 
                    className="w-full h-full object-contain max-h-[280px]"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Instructions Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-3xl md:text-4xl font-bold text-center text-slate-800 mb-16">
            {t('instructions.title')}
          </h2>

          <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {/* Has Printer */}
            <div className="p-8 rounded-3xl bg-sage-50 border border-sage-200">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-14 h-14 rounded-2xl bg-sage-100 flex items-center justify-center">
                  <svg className="w-7 h-7 text-sage-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z" />
                  </svg>
                </div>
                <h3 className="text-xl font-bold text-slate-800">{t('instructions.hasPrinter.title')}</h3>
              </div>
              <div className="space-y-4 text-slate-600">
                <p>{t('instructions.hasPrinter.description')}</p>
                <div className="p-4 bg-white rounded-xl border border-sage-100">
                  <p className="text-sm">
                    <span className="font-medium text-sage-700">{t('instructions.hasPrinter.tip')}</span> {t('instructions.hasPrinter.tipText')}
                  </p>
                </div>
              </div>
            </div>
            
            {/* No Printer */}
            <div className="p-8 rounded-3xl bg-terracotta-50 border border-terracotta-200">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-14 h-14 rounded-2xl bg-terracotta-100 flex items-center justify-center">
                  <svg className="w-7 h-7 text-terracotta-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                  </svg>
                </div>
                <h3 className="text-xl font-bold text-slate-800">{t('instructions.noPrinter.title')}</h3>
              </div>
              <div className="space-y-3 text-slate-600">
                <p className="font-medium">{t('instructions.noPrinter.description')}</p>
                <ul className="space-y-2">
                  <li className="flex items-start gap-2">
                    <span className="w-6 h-6 rounded-full bg-terracotta-100 text-terracotta-600 flex items-center justify-center text-sm font-medium shrink-0 mt-0.5">1</span>
                    <span>{t('instructions.noPrinter.option1')}</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-6 h-6 rounded-full bg-terracotta-100 text-terracotta-600 flex items-center justify-center text-sm font-medium shrink-0 mt-0.5">2</span>
                    <span>{t('instructions.noPrinter.option2')}</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-6 h-6 rounded-full bg-terracotta-100 text-terracotta-600 flex items-center justify-center text-sm font-medium shrink-0 mt-0.5">3</span>
                    <span>{t('instructions.noPrinter.option3')}</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
              </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 bg-cream-50">
        <div className="max-w-3xl mx-auto px-6">
          <h2 className="text-3xl md:text-4xl font-bold text-center text-slate-800 mb-12">
            {t('faq.title')}
          </h2>

          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <div
                key={index}
                className="bg-white rounded-2xl border border-cream-200 overflow-hidden"
              >
                <button
                  onClick={() => setOpenFaq(openFaq === index ? null : index)}
                  className="w-full px-6 py-5 flex items-center justify-between text-left"
                >
                  <span className="font-semibold text-slate-800">{faq.question}</span>
                  <svg
                    className={`w-5 h-5 text-slate-400 transition-transform duration-200 ${
                      openFaq === index ? 'rotate-180' : ''
                    }`}
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </button>
                <div
                  className={`overflow-hidden transition-all duration-200 ${
                    openFaq === index ? 'max-h-40' : 'max-h-0'
                  }`}
                >
                  <p className="px-6 pb-5 text-slate-600">{faq.answer}</p>
                </div>
              </div>
            ))}
            </div>
        </div>
      </section>

        {/* Footer */}
      <footer className="py-12 bg-slate-800">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <p className="text-slate-400 text-lg mb-4">
            {t('footer.madeWith')}
          </p>
          <a 
            href="https://github.com/ulanenko/slady" 
            target="_blank" 
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-sm text-slate-500 hover:text-terracotta-400 transition-colors"
          >
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
              <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.477 2 12c0 4.42 2.865 8.17 6.839 9.49.5.092.682-.217.682-.482 0-.237-.008-.866-.013-1.7-2.782.604-3.369-1.34-3.369-1.34-.454-1.156-1.11-1.464-1.11-1.464-.908-.62.069-.608.069-.608 1.003.07 1.531 1.03 1.531 1.03.892 1.529 2.341 1.087 2.91.831.092-.646.35-1.086.636-1.336-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.269 2.75 1.025A9.578 9.578 0 0112 6.836c.85.004 1.705.114 2.504.336 1.909-1.294 2.747-1.025 2.747-1.025.546 1.377.203 2.394.1 2.647.64.699 1.028 1.592 1.028 2.683 0 3.842-2.339 4.687-4.566 4.935.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.743 0 .267.18.578.688.48C19.138 20.167 22 16.418 22 12c0-5.523-4.477-10-10-10z"/>
            </svg>
            {t('footer.github')}
          </a>
        </div>
        </footer>
    </main>
  );
}
