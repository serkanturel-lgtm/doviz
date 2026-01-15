
import React from 'react';
import { CurrencyConfig, Operation } from '../types';

interface CurrencyRowProps {
  config: CurrencyConfig;
  value: string;
  onChange: (id: string, value: string) => void;
  onRateChange: (id: string, rate: number, operation: Operation) => void;
  isAdmin: boolean;
}

const CurrencyRow: React.FC<CurrencyRowProps> = ({ config, value, onChange, onRateChange, isAdmin }) => {
  const numericInput = parseFloat(value) || 0;
  
  // Logic: Result = input * rate OR input / rate
  const result = config.operation === 'multiply' 
    ? numericInput * config.rate 
    : numericInput / config.rate;

  return (
    <div className={`relative overflow-hidden bg-white rounded-2xl shadow-sm border transition-all duration-300 ${isAdmin ? 'border-orange-300 bg-orange-50/20 ring-1 ring-orange-100' : 'border-slate-100 hover:shadow-md'}`}>
      <div className="p-4 md:p-6 flex flex-col md:flex-row md:items-center gap-6">
        
        {/* Flag & Name */}
        <div className="flex items-center gap-4 min-w-[180px]">
          <div className="w-12 h-12 flex items-center justify-center text-3xl bg-slate-50 rounded-full border border-slate-100 shadow-sm">
            {config.flag}
          </div>
          <div>
            <h3 className="font-bold text-slate-900 text-lg leading-tight">{config.code}</h3>
            <p className="text-xs font-medium text-slate-500 uppercase tracking-wide">{config.name}</p>
          </div>
        </div>

        {/* User Input Area */}
        <div className="flex-1">
          <label className="block text-[10px] uppercase font-bold text-slate-400 mb-1.5 ml-1">
            Giriş Yapılan Tutar ({config.code})
          </label>
          <div className="relative group">
            <input
              type="number"
              value={value}
              onChange={(e) => onChange(config.id, e.target.value)}
              placeholder="0.00"
              className="w-full bg-slate-50/50 border border-slate-200 rounded-xl px-4 py-3 text-xl font-bold text-slate-800 focus:bg-white focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 outline-none transition-all placeholder:text-slate-300"
            />
          </div>
        </div>

        {/* Rate Configuration (Admin Only) */}
        {isAdmin && (
          <div className="md:w-64 p-3 bg-white rounded-xl border border-orange-200 shadow-inner flex flex-col gap-2">
            <label className="block text-[10px] uppercase font-extrabold text-orange-500">
              Yönetici: Kur Ayarı
            </label>
            <div className="flex gap-2">
              <select
                value={config.operation}
                onChange={(e) => onRateChange(config.id, config.rate, e.target.value as Operation)}
                className="bg-orange-100 border-none text-sm font-bold rounded-lg px-2 py-2 outline-none text-orange-700 cursor-pointer hover:bg-orange-200 transition-colors"
              >
                <option value="multiply">Çarp (×)</option>
                <option value="divide">Böl (÷)</option>
              </select>
              <input
                type="number"
                step="0.000001"
                value={config.rate}
                onChange={(e) => onRateChange(config.id, parseFloat(e.target.value) || 0, config.operation)}
                className="w-full px-3 py-2 bg-orange-50 border border-orange-100 rounded-lg text-sm font-mono font-bold outline-none focus:ring-2 focus:ring-orange-300 text-orange-900"
              />
            </div>
          </div>
        )}

        {/* Static Calculation Info (User Mode) */}
        {!isAdmin && (
          <div className="hidden lg:block md:w-32 text-center border-l border-slate-100 pl-4">
            <div className="text-[10px] text-slate-300 uppercase font-bold mb-1">Kur</div>
            <div className="text-sm font-mono text-slate-400 bg-slate-50 px-2 py-1 rounded">
              {config.operation === 'multiply' ? '×' : '÷'} {config.rate}
            </div>
          </div>
        )}

        {/* Computed Result */}
        <div className="md:w-44 text-right flex flex-col justify-center">
          <label className="block text-[10px] uppercase font-bold text-slate-400 mb-1 mr-1">
            Sonuç (USD)
          </label>
          <div className={`text-2xl font-black tracking-tight ${result > 0 ? 'text-blue-600' : 'text-slate-300'}`}>
            {result.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
            <span className="ml-1 text-sm font-bold opacity-50">USD</span>
          </div>
        </div>

      </div>
    </div>
  );
};

export default CurrencyRow;
