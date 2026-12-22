import React from 'react';
import { useTranslation } from 'react-i18next';
import { Globe } from 'lucide-react';

export default function LanguageSwitcher({ className = '' }) {
  const { i18n } = useTranslation();
  const currentLang = i18n.language ? i18n.language.slice(0, 2) : 'es';

  const switchLanguage = (lang) => {
    if (lang === currentLang) return;
    i18n.changeLanguage(lang);
    if (typeof window !== 'undefined') {
      localStorage.setItem('hombros_lang_v2', lang);
    }
  };

  return (
    <div
      className={`inline-flex items-center gap-1 p-1 rounded-[4px] bg-[#f4f4f2] border border-[#e2e8f0] font-sans text-xs select-none ${className}`}
      title={currentLang === 'es' ? 'Switch to English' : 'Cambiar a Español'}
    >
      <div className="pl-1.5 pr-0.5 text-[#111111]">
        <Globe className="w-3.5 h-3.5" />
      </div>

      <button
        type="button"
        onClick={() => switchLanguage('es')}
        className={`px-2 py-0.5 rounded-[3px] font-extrabold uppercase tracking-wider transition-all ${
          currentLang === 'es'
            ? 'bg-[#111111] text-white'
            : 'text-[#666666] hover:text-[#111111] hover:bg-white'
        }`}
      >
        ES
      </button>

      <button
        type="button"
        onClick={() => switchLanguage('en')}
        className={`px-2 py-0.5 rounded-[3px] font-extrabold uppercase tracking-wider transition-all ${
          currentLang === 'en'
            ? 'bg-[#111111] text-white'
            : 'text-[#666666] hover:text-[#111111] hover:bg-white'
        }`}
      >
        EN
      </button>
    </div>
  );
}
