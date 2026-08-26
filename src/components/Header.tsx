import React from 'react';
import type { ViewDevice } from '../types/auth';
import { Sparkles } from 'lucide-react';

interface HeaderProps {
  viewDevice?: ViewDevice;
  onDeviceChange?: (device: ViewDevice) => void;
  lang?: 'zh' | 'en';
  onLangToggle?: () => void;
}

export const Header: React.FC<HeaderProps> = ({
}) => {
  return (
    <div className="w-full bg-[#f6f5f0]">
      <header className="w-full max-w-6xl mx-auto px-4 pt-4 pb-2 flex items-center justify-between select-none ">
      {/* Wisora Brand */}
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-indigo-600 via-indigo-500 to-purple-600 flex items-center justify-center text-white shadow-md shadow-indigo-500/20 ring-2 ring-white">
          <Sparkles className="w-5 h-5 text-amber-300" />
        </div>
        <div>
          <div className="flex items-center gap-1.5">
            <span className="text-xl font-black tracking-tight text-slate-900 font-sans">Wisora</span>
            <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-indigo-100 text-indigo-700">AI</span>
          </div>
          <p className="text-[11px] text-slate-600 font-medium hidden sm:block">多端响应式智能工作台</p>
        </div>
      </div>

      {/* Responsive View Switcher Controls & Language Pill */}
      {/* <div className="flex items-center gap-2 sm:gap-3">
        <div className="p-1 rounded-xl bg-slate-200/80 backdrop-blur-md border border-slate-300/50 flex items-center gap-0.5 text-xs">
          <button
            onClick={() => onDeviceChange('auto')}
            className={`flex items-center gap-1 px-2.5 py-1 rounded-lg font-medium transition-all ${
              viewDevice === 'auto'
                ? 'bg-white text-indigo-700 shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
            title="自动适配当前屏幕宽度"
          >
            <Monitor className="w-3.5 h-3.5" />
            <span className="hidden md:inline">自动</span>
          </button>
          
          <button
            onClick={() => onDeviceChange('desktop')}
            className={`flex items-center gap-1 px-2.5 py-1 rounded-lg font-medium transition-all ${
              viewDevice === 'desktop'
                ? 'bg-white text-indigo-700 shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
            title="强制模拟 Web 桌面端双栏布局"
          >
            <Laptop className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Web 视图</span>
          </button>

          <button
            onClick={() => onDeviceChange('h5')}
            className={`flex items-center gap-1 px-2.5 py-1 rounded-lg font-medium transition-all ${
              viewDevice === 'h5'
                ? 'bg-white text-indigo-700 shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
            title="强制模拟 H5 移动端单栏视图"
          >
            <Smartphone className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">H5 视图</span>
          </button>
        </div>


        <Button
          variant="outline"
          size="sm"
          onClick={onLangToggle}
          className="rounded-xl border-slate-200 bg-white/90 text-xs font-medium text-slate-700 hover:bg-slate-50 shadow-xs flex items-center gap-1.5"
        >
          <Languages className="w-3.5 h-3.5 text-indigo-600" />
          <span>{lang === 'zh' ? '中文 / English' : 'English / 中文'}</span>
        </Button>
      </div> */}
    </header>
    </div>
    
  );
};
