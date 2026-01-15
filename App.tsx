
import React, { useState, useMemo, useCallback, useEffect } from 'react';
import { CurrencyConfig, CurrencyInputState, Operation } from './types';
import { DEFAULT_CURRENCIES, ADMIN_PASSWORD, STORAGE_KEY } from './constants';
import CurrencyRow from './components/CurrencyRow';

const App: React.FC = () => {
  const [isAdmin, setIsAdmin] = useState(false);
  const [currencies, setCurrencies] = useState<CurrencyConfig[]>(DEFAULT_CURRENCIES);
  const [inputs, setInputs] = useState<CurrencyInputState>({});
  const [isLoaded, setIsLoaded] = useState(false);

  // Persistence: Load from LocalStorage (Perfect for FTP/Static deployments)
  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) {
          setCurrencies(parsed);
        }
      } catch (e) {
        console.error("Failed to load saved configuration", e);
      }
    }
    setIsLoaded(true);
  }, []);

  // Persistence: Save on every rate change
  useEffect(() => {
    if (isLoaded) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(currencies));
    }
  }, [currencies, isLoaded]);

  const handleInputChange = useCallback((id: string, value: string) => {
    setInputs(prev => ({ ...prev, [id]: value }));
  }, []);

  const handleRateChange = useCallback((id: string, rate: number, operation: Operation) => {
    setCurrencies(prev => prev.map(c => 
      c.id === id ? { ...c, rate, operation } : c
    ));
  }, []);

  const toggleAdmin = () => {
    if (isAdmin) {
      setIsAdmin(false);
    } else {
      const pass = prompt("Yönetici Panel Şifresini Giriniz:");
      if (pass === ADMIN_PASSWORD) {
        setIsAdmin(true);
      } else if (pass !== null) {
        alert("Hatalı şifre!");
      }
    }
  };

  const grandTotal = useMemo(() => {
    return currencies.reduce((sum, config) => {
      const val = parseFloat(inputs[config.id] || '0');
      if (isNaN(val)) return sum;
      const converted = config.operation === 'multiply' 
        ? val * config.rate 
        : val / config.rate;
      return sum + converted;
    }, 0);
  }, [currencies, inputs]);

  const resetAll = () => {
    setInputs({});
  };

  if (!isLoaded) return null;

  return (
    <div className="min-h-screen bg-[#fcfdfe] pb-40">
      {/* Navbar */}
      <nav className="bg-white border-b border-slate-100 sticky top-0 z-40 backdrop-blur-md bg-white/80">
        <div className="max-w-5xl mx-auto px-4 h-20 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className={`w-10 h-10 rounded-xl flex items-center justify-center text-white text-xl font-black shadow-lg transition-all transform hover:scale-105 duration-300 ${isAdmin ? 'bg-orange-500 shadow-orange-200 rotate-12' : 'bg-blue-600 shadow-blue-200'}`}>
              {isAdmin ? 'M' : '$'}
            </div>
            <div>
              <h1 className="text-xl font-black text-slate-900 tracking-tighter uppercase">
                Global<span className={isAdmin ? 'text-orange-600' : 'text-blue-600'}>Calc</span>
              </h1>
              <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest leading-none">
                {isAdmin ? 'Yönetim Paneli' : 'Para Birimi Hesaplayıcı'}
              </p>
            </div>
          </div>
          
          <div className="flex items-center gap-2">
            <button 
              onClick={resetAll}
              className="px-4 py-2 text-xs font-bold text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-all active:scale-95"
            >
              TÜMÜNÜ TEMİZLE
            </button>
            <div className="h-6 w-[1px] bg-slate-100 mx-2"></div>
            <button 
              onClick={toggleAdmin}
              className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-black tracking-wide transition-all shadow-sm active:scale-95 ${
                isAdmin 
                ? 'bg-slate-900 text-white hover:bg-slate-800' 
                : 'bg-slate-50 text-slate-600 hover:bg-slate-100 border border-slate-100'
              }`}
            >
              {isAdmin ? (
                <>
                  <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse"></span>
                  PANELİ KAPAT
                </>
              ) : (
                'YÖNETİCİ GİRİŞİ'
              )}
            </button>
          </div>
        </div>
      </nav>

      {/* Header Info */}
      <header className="max-w-5xl mx-auto px-4 pt-12 pb-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="max-w-xl">
            <h2 className="text-3xl font-black text-slate-900 tracking-tight">
              {isAdmin ? 'Sistem Kurları Yönetimi' : 'Detaylı Döviz Hesaplaması'}
            </h2>
            <p className="text-slate-500 font-medium mt-2 leading-relaxed">
              {isAdmin 
                ? 'Buradan para birimleri için sabit kurları ve işlem tiplerini (çarpma/bölme) belirleyebilirsiniz. Yaptığınız değişiklikler anında kaydedilir.' 
                : 'Farklı ülkelerin para birimlerine göre tutarları giriniz. Sistem otomatik olarak USD karşılığını hesaplayıp en altta genel toplamı gösterecektir.'
              }
            </p>
          </div>
          
          {isAdmin && (
            <div className="bg-orange-100 text-orange-700 px-4 py-3 rounded-2xl border border-orange-200 flex items-center gap-3">
              <div className="p-2 bg-orange-200 rounded-lg">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"></path></svg>
              </div>
              <div>
                <p className="text-xs font-black uppercase">Düzenleme Modu Aktif</p>
                <p className="text-[10px] font-bold opacity-75">Kurlar kalıcı olarak güncellenir.</p>
              </div>
            </div>
          )}
        </div>
      </header>

      {/* Currency Grid */}
      <main className="max-w-5xl mx-auto px-4">
        <div className="grid grid-cols-1 gap-5">
          {currencies.map(currency => (
            <CurrencyRow
              key={currency.id}
              config={currency}
              value={inputs[currency.id] || ''}
              onChange={handleInputChange}
              onRateChange={handleRateChange}
              isAdmin={isAdmin}
            />
          ))}
        </div>
      </main>

      {/* Floating Sticky Footer for Total */}
      <footer className="fixed bottom-6 left-0 right-0 z-40 px-4">
        <div className="max-w-5xl mx-auto bg-slate-900 rounded-3xl shadow-2xl shadow-blue-900/20 overflow-hidden border border-slate-800">
          <div className="absolute inset-0 bg-gradient-to-r from-blue-600/10 to-transparent pointer-events-none"></div>
          <div className="relative px-8 py-6 md:py-8 flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-blue-600 rounded-2xl flex items-center justify-center shadow-lg shadow-blue-500/30">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z"></path></svg>
              </div>
              <div>
                <h4 className="text-blue-400 text-xs font-black uppercase tracking-widest mb-1">DİPTOPLAM (GENEL TOPLAM)</h4>
                <p className="text-slate-400 text-xs font-medium">Tüm girişlerin USD bazında birleştirilmiş tutarı</p>
              </div>
            </div>
            
            <div className="flex flex-col items-center md:items-end">
              <div className="flex items-baseline gap-2">
                <span className="text-white text-4xl md:text-5xl font-black tabular-nums tracking-tighter">
                  {grandTotal.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                </span>
                <span className="text-blue-500 text-2xl font-black">USD</span>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
