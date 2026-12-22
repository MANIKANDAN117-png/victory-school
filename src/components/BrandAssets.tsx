import React, { useState } from 'react';

export function VictoryCrest({ className = '', alt = 'Victory Matriculation Higher Secondary School Crest' }: { className?: string; alt?: string }) {
  return (
    <img
      src="/assets/aistudio/victory_school_original_logo_9dbb4ca6.png"
      alt={alt}
      className={className}
      style={{ objectFit: 'contain' }}
      decoding="async"
    />
  );
}

export function SunlitFoliageLeft({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 180 280"
      className={className}
      aria-hidden="true"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <linearGradient id="leafA" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#65A30D" />
          <stop offset="100%" stopColor="#166534" />
        </linearGradient>
        <linearGradient id="leafB" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#84CC16" />
          <stop offset="100%" stopColor="#15803D" />
        </linearGradient>
      </defs>
      {/* Branch Stems */}
      <path d="M-8 10 Q48 64 96 150" stroke="#3F2E21" strokeWidth="4" strokeLinecap="round" opacity="0.7" />
      <path d="M-6 58 Q38 118 68 206" stroke="#3F2E21" strokeWidth="3" strokeLinecap="round" opacity="0.65" />
      {/* Layered Sunlit Leaves */}
      <ellipse cx="26" cy="24" rx="28" ry="12" transform="rotate(28 26 24)" fill="url(#leafA)" opacity="0.92" />
      <ellipse cx="58" cy="14" rx="24" ry="10" transform="rotate(8 58 14)" fill="url(#leafB)" opacity="0.88" />
      <ellipse cx="42" cy="60" rx="30" ry="12" transform="rotate(42 42 60)" fill="url(#leafB)" opacity="0.9" />
      <ellipse cx="82" cy="52" rx="25" ry="10" transform="rotate(16 82 52)" fill="url(#leafA)" opacity="0.82" />
      <ellipse cx="18" cy="96" rx="28" ry="11" transform="rotate(52 18 96)" fill="url(#leafA)" opacity="0.94" />
      <ellipse cx="64" cy="102" rx="26" ry="11" transform="rotate(34 64 102)" fill="url(#leafB)" opacity="0.86" />
      <ellipse cx="102" cy="98" rx="20" ry="8" transform="rotate(20 102 98)" fill="url(#leafB)" opacity="0.72" />
      <ellipse cx="34" cy="148" rx="26" ry="10" transform="rotate(60 34 148)" fill="url(#leafA)" opacity="0.88" />
      <ellipse cx="76" cy="146" rx="22" ry="9" transform="rotate(40 76 146)" fill="url(#leafA)" opacity="0.76" />
      <ellipse cx="54" cy="196" rx="22" ry="8.5" transform="rotate(55 54 196)" fill="url(#leafB)" opacity="0.7" />
    </svg>
  );
}

export function SixthCiviliansLogo({ className = '' }: { className?: string }) {
  return (
    <img
      src="/assets/aistudio/Screenshot_2026-08-19_212511_d224613c.png"
      alt="6th Civilians logo"
      className={`w-full h-full object-contain block ${className}`.trim()}
      decoding="async"
    />
  );
}

export function EdwthAcademyLogo({ className = '' }: { className?: string }) {
  return (
    <img
      src="/assets/aistudio/EdWth_academy_70adc159.png"
      alt="EdWth Academy logo"
      className={`w-full h-full object-contain block ${className}`.trim()}
      decoding="async"
    />
  );
}

export function TeamGambitLogo({ className = '' }: { className?: string }) {
  return (
    <img
      src="/assets/aistudio/WhatsApp_Image_2026-12-18_at_2.35.31_PM_7aa1a339.jpeg"
      alt="Team Gambit logo"
      className={`w-full h-full block ${className}`.trim()}
      decoding="async"
    />
  );
}

interface SafeImageProps extends React.ImgHTMLAttributes<HTMLImageElement> {
  fallbackTitle?: string;
}

export function SafeImage({ fallbackTitle = 'Victory Campus', className = '', alt, ...props }: SafeImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-sky-100 via-slate-50 to-blue-100 text-[#0F2D48] p-4 text-center ${className}`}
        role="img"
        aria-label={alt || fallbackTitle}
      >
        <VictoryCrest className="w-12 h-12 mb-2 opacity-80" alt="" />
        <span className="text-xs font-bold">{fallbackTitle}</span>
      </div>
    );
  }

  return (
    <img
      {...props}
      alt={alt}
      className={className}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
    />
  );
}
