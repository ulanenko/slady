'use client';

import { ModelParams } from '../generator/page';
import { useLanguage } from '@/lib/i18n/LanguageContext';

interface ParameterControlsProps {
  params: ModelParams;
  onChange: <K extends keyof ModelParams>(key: K, value: ModelParams[K]) => void;
}

// Common shoe sizes for quick selection
const SHOE_SIZES = [28, 30, 32, 34, 36, 38, 40, 42, 43, 44, 46, 48];

export default function ParameterControls({ params, onChange }: ParameterControlsProps) {
  const { t } = useLanguage();

  return (
    <div className="bg-white rounded-2xl p-6 border border-cream-200 shadow-sm">
      <h2 className="font-semibold text-slate-700 mb-4 flex items-center gap-2">
        <svg className="w-5 h-5 text-terracotta-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4" />
        </svg>
        {t('controls.shoeSize')}
      </h2>
      
      {/* Size Quick Select */}
      <div className="mb-6">
        <label className="text-sm text-slate-500 mb-2 block">{t('controls.quickSelect')}</label>
        <div className="grid grid-cols-4 gap-2">
          {SHOE_SIZES.map((size) => (
            <button
              key={size}
              onClick={() => onChange('targetSize', size)}
              className={`py-2 px-3 rounded-xl text-sm font-medium transition-all ${
                params.targetSize === size
                  ? 'bg-sage-500 text-white shadow-md shadow-sage-500/20'
                  : 'bg-cream-100 text-slate-600 hover:bg-cream-200'
              }`}
            >
              {size}
            </button>
          ))}
        </div>
      </div>

      {/* Custom Size Slider */}
      <div className="mb-6 group">
        <div className="flex items-center justify-between mb-2">
          <label className="text-sm text-slate-500">{t('controls.customSize')}</label>
          <div className="flex items-center gap-2">
            <span className="text-terracotta-500 font-bold text-lg">{params.targetSize - 1}-{params.targetSize + 1}</span>
          </div>
        </div>
        <input
          type="range"
          value={params.targetSize}
          onChange={(e) => onChange('targetSize', parseInt(e.target.value))}
          min={24}
          max={50}
          step={1}
          className="w-full accent-terracotta-500"
        />
        <div className="flex justify-between text-xs text-slate-400 mt-1">
          <span>24</span>
          <span>50</span>
        </div>
      </div>

      {/* Divider */}
      <div className="border-t border-cream-200 my-5"></div>

      <h3 className="font-medium text-slate-600 mb-4 flex items-center gap-2">
        <svg className="w-4 h-4 text-terracotta-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
        </svg>
        {t('controls.designOptions')}
      </h3>

      <div className="space-y-4">
        {/* Thickness */}
        <div className="group">
          <div className="flex items-center justify-between mb-2">
            <label className="text-sm text-slate-500">{t('controls.thickness')}</label>
            <div className="flex items-center gap-1">
              <input
                type="number"
                value={params.thickness}
                onChange={(e) => onChange('thickness', parseFloat(e.target.value) || 1)}
                min={1}
                max={5}
                step={0.5}
                className="w-14 text-right text-sm py-1 px-2 bg-cream-50 border border-cream-200 rounded-lg text-slate-700 focus:border-terracotta-400 focus:ring-2 focus:ring-terracotta-100 outline-none"
              />
              <span className="text-xs text-slate-400 w-6">{t('controls.mm')}</span>
            </div>
          </div>
          <input
            type="range"
            value={params.thickness}
            onChange={(e) => onChange('thickness', parseFloat(e.target.value))}
            min={1}
            max={5}
            step={0.5}
            className="w-full accent-terracotta-500"
          />
        </div>

        {/* Border Width */}
        <div className="group">
          <div className="flex items-center justify-between mb-2">
            <label className="text-sm text-slate-500">{t('controls.borderWidth')}</label>
            <div className="flex items-center gap-1">
              <input
                type="number"
                value={params.borderWidth}
                onChange={(e) => onChange('borderWidth', parseFloat(e.target.value) || 3)}
                min={3}
                max={15}
                step={1}
                className="w-14 text-right text-sm py-1 px-2 bg-cream-50 border border-cream-200 rounded-lg text-slate-700 focus:border-terracotta-400 focus:ring-2 focus:ring-terracotta-100 outline-none"
              />
              <span className="text-xs text-slate-400 w-6">{t('controls.mm')}</span>
            </div>
          </div>
          <input
            type="range"
            value={params.borderWidth}
            onChange={(e) => onChange('borderWidth', parseFloat(e.target.value))}
            min={3}
            max={15}
            step={1}
            className="w-full accent-terracotta-500"
          />
        </div>

        {/* Circle Radius */}
        <div className="group">
          <div className="flex items-center justify-between mb-2">
            <label className="text-sm text-slate-500">{t('controls.holeSize')}</label>
            <div className="flex items-center gap-1">
              <input
                type="number"
                value={params.circleRad}
                onChange={(e) => onChange('circleRad', parseFloat(e.target.value) || 2)}
                min={2}
                max={10}
                step={0.5}
                className="w-14 text-right text-sm py-1 px-2 bg-cream-50 border border-cream-200 rounded-lg text-slate-700 focus:border-terracotta-400 focus:ring-2 focus:ring-terracotta-100 outline-none"
              />
              <span className="text-xs text-slate-400 w-6">{t('controls.mm')}</span>
            </div>
          </div>
          <input
            type="range"
            value={params.circleRad}
            onChange={(e) => onChange('circleRad', parseFloat(e.target.value))}
            min={2}
            max={10}
            step={0.5}
            className="w-full accent-terracotta-500"
          />
        </div>

        {/* Circle Spacing */}
        <div className="group">
          <div className="flex items-center justify-between mb-2">
            <label className="text-sm text-slate-500">{t('controls.holeSpacing')}</label>
            <div className="flex items-center gap-1">
              <input
                type="number"
                value={params.circleSpacing}
                onChange={(e) => onChange('circleSpacing', parseFloat(e.target.value) || 2)}
                min={2}
                max={12}
                step={1}
                className="w-14 text-right text-sm py-1 px-2 bg-cream-50 border border-cream-200 rounded-lg text-slate-700 focus:border-terracotta-400 focus:ring-2 focus:ring-terracotta-100 outline-none"
              />
              <span className="text-xs text-slate-400 w-6">{t('controls.mm')}</span>
            </div>
          </div>
          <input
            type="range"
            value={params.circleSpacing}
            onChange={(e) => onChange('circleSpacing', parseFloat(e.target.value))}
            min={2}
            max={12}
            step={1}
            className="w-full accent-terracotta-500"
          />
        </div>

        {/* Show Text Toggle */}
        <div className="flex items-center justify-between py-2">
          <label className="text-sm text-slate-500">{t('controls.showSizeHeart')}</label>
          <button
            onClick={() => onChange('showText', !params.showText)}
            className={`relative w-12 h-6 rounded-full transition-colors ${
              params.showText ? 'bg-sage-500' : 'bg-slate-300'
            }`}
          >
            <span
              className={`absolute top-1 w-4 h-4 rounded-full bg-white shadow-sm transition-transform ${
                params.showText ? 'left-7' : 'left-1'
              }`}
            />
          </button>
        </div>
      </div>
    </div>
  );
}
