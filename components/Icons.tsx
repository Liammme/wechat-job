import React from 'react';

export const IconX = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
  </svg>
);

export const IconNotion = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
    <path d="M4.222 2.378a.86.86 0 0 0-.672.338.82.82 0 0 0-.1.724l1.325 10.377a3.52 3.52 0 0 0 2.256 2.92L14.47 19.33a.625.625 0 0 0 .54-.055.632.632 0 0 0 .31-.497l.142-1.637 3.515 1.09c.67.21 1.348-.3 1.32-.973l-.707-13.628a.936.936 0 0 0-.485-.758 1.01 1.01 0 0 0-.965.04L4.223 2.378zm11.753 3.65L12.78 16.32l-2.006-.62 3.33-10.026 1.87.354zm-3.085.656L9.617 15.34l-1.93-.6 3.013-8.84 2.19.734z" />
  </svg>
);

export const IconXiaoHongShu = ({ className }: { className?: string }) => (
  <div className={`bg-[#ff2442] text-white flex items-center justify-center rounded-md font-bold text-[10px] ${className}`} style={{ aspectRatio: '1/1' }}>
    小红书
  </div>
);

export const LogoPlaceholder = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 40 40" fill="none" className={className}>
    <path d="M10 20L20 10L30 20L20 30L10 20Z" fill="#3B82F6" />
    <path d="M20 0L40 20L20 40L0 20L20 0Z" fill="currentColor" fillOpacity="0.2" />
  </svg>
);
