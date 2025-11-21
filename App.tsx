import React, { useState } from 'react';
import { REGIONS, PLANET_NAME } from './constants';
import { RegionType } from './types';
import RegionDetail from './components/RegionDetail';
import ChatInterface from './components/ChatInterface';
import BalanceChart from './components/BalanceChart';
import WorldMap from './components/WorldMap';
import { Globe, Compass, Info, Zap, ShieldAlert, Map as MapIcon } from 'lucide-react';

const App: React.FC = () => {
  const [view, setView] = useState<'dashboard' | 'map' | RegionType>('dashboard');

  // Simple router
  if (view === 'map') {
    return <WorldMap onBack={() => setView('dashboard')} />;
  }

  if (view !== 'dashboard') {
    const regionData = REGIONS[view as RegionType];
    return <RegionDetail region={regionData} onBack={() => setView('dashboard')} />;
  }

  return (
    <div className="min-h-screen bg-slate-950 text-slate-200 font-sans selection:bg-emerald-500/30">
      {/* Navigation Bar */}
      <nav className="sticky top-0 z-50 backdrop-blur-md bg-slate-950/80 border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2 cursor-pointer" onClick={() => setView('dashboard')}>
            <Globe className="text-emerald-500 w-6 h-6 animate-pulse" />
            <span className="font-bold text-xl tracking-wider uppercase text-white">{PLANET_NAME}</span>
          </div>
          <div className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-400">
            <button 
              onClick={() => setView('map')}
              className="hover:text-emerald-400 cursor-pointer transition-colors flex items-center gap-2"
            >
              <MapIcon size={16} /> Карта Мира
            </button>
            <span className="hover:text-emerald-400 cursor-pointer transition-colors">Реестр Гильдий</span>
            <span className="hover:text-emerald-400 cursor-pointer transition-colors">Протоколы Ветра</span>
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        
        {/* Hero Section */}
        <section className="relative rounded-3xl overflow-hidden bg-slate-900 border border-slate-800 p-8 md:p-12 flex flex-col md:flex-row items-center gap-12 shadow-2xl">
            <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-emerald-900/20 to-transparent pointer-events-none"></div>
            <div className="flex-1 space-y-6 z-10">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-400 text-xs font-bold uppercase tracking-widest border border-emerald-500/20">
                <Zap size={12} /> Купола Ветра Стабильны
              </div>
              <h1 className="text-4xl md:text-5xl font-bold text-white leading-tight">
                Добро пожаловать в <br/>
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-emerald-400 to-rose-400">
                  Башню Равновесия
                </span>
              </h1>
              <p className="text-slate-400 text-lg max-w-xl leading-relaxed">
                Центр управления климатом. Маги Ветра поддерживают жизнь на планете. Следите за активностью Разломов, записывайтесь в Гильдии и защищайте караваны Магов Земли от ночных монстров.
              </p>
              <div className="flex items-center gap-4 pt-2">
                 <div className="flex items-center gap-2 text-rose-400 text-sm font-bold bg-rose-950/30 px-3 py-2 rounded-lg border border-rose-900/50">
                    <ShieldAlert size={16} />
                    Угроза нападения Кланов
                 </div>
                 <button 
                   onClick={() => setView('map')}
                   className="flex items-center gap-2 text-emerald-400 text-sm font-bold hover:underline"
                 >
                    <MapIcon size={16} /> Открыть Карту
                 </button>
              </div>
            </div>
            <div className="flex-1 w-full max-w-md">
               <BalanceChart />
            </div>
        </section>

        {/* Region Selection Grid */}
        <section>
          <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-2">
            <Compass className="text-emerald-500" /> Сектора Планеты
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            
            {/* North */}
            <div 
              onClick={() => setView(RegionType.NORTH)}
              className="group relative h-64 rounded-2xl overflow-hidden cursor-pointer border border-slate-800 hover:border-cyan-500/50 transition-all duration-300 shadow-lg"
            >
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent z-10"></div>
              <img 
                src={REGIONS.NORTH.image} 
                alt="North" 
                className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
              />
              <div className="absolute bottom-0 left-0 p-6 z-20 w-full">
                <div className="text-cyan-400 text-xs font-bold uppercase mb-1 tracking-widest">Северный Полюс</div>
                <h3 className="text-2xl font-bold text-white group-hover:text-cyan-200 transition-colors">Маги Воды</h3>
                <p className="text-slate-300 text-sm mt-2 line-clamp-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 translate-y-2 group-hover:translate-y-0">
                  Ледяные трещины, подземелья и техно-кланы.
                </p>
              </div>
            </div>

            {/* Equator */}
             <div 
              onClick={() => setView(RegionType.EQUATOR)}
              className="group relative h-64 rounded-2xl overflow-hidden cursor-pointer border border-slate-800 hover:border-emerald-500/50 transition-all duration-300 shadow-lg"
            >
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent z-10"></div>
              <img 
                src={REGIONS.EQUATOR.image} 
                alt="Equator" 
                className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
              />
              <div className="absolute bottom-0 left-0 p-6 z-20 w-full">
                <div className="text-emerald-400 text-xs font-bold uppercase mb-1 tracking-widest">Экватор</div>
                <h3 className="text-2xl font-bold text-white group-hover:text-emerald-200 transition-colors">Маги Земли и Ветра</h3>
                 <p className="text-slate-300 text-sm mt-2 line-clamp-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 translate-y-2 group-hover:translate-y-0">
                  Башня Равновесия, караваны и здания Гильдий.
                </p>
              </div>
            </div>

            {/* South */}
            <div 
              onClick={() => setView(RegionType.SOUTH)}
              className="group relative h-64 rounded-2xl overflow-hidden cursor-pointer border border-slate-800 hover:border-rose-500/50 transition-all duration-300 shadow-lg"
            >
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent z-10"></div>
              <img 
                src={REGIONS.SOUTH.image} 
                alt="South" 
                className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
              />
              <div className="absolute bottom-0 left-0 p-6 z-20 w-full">
                <div className="text-rose-400 text-xs font-bold uppercase mb-1 tracking-widest">Южный Полюс</div>
                <h3 className="text-2xl font-bold text-white group-hover:text-rose-200 transition-colors">Маги Огня</h3>
                 <p className="text-slate-300 text-sm mt-2 line-clamp-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 translate-y-2 group-hover:translate-y-0">
                  Лавовые крепости и машины для войны.
                </p>
              </div>
            </div>

          </div>
        </section>

        {/* Research & AI Section */}
        <section className="grid grid-cols-1 lg:grid-cols-2 gap-8 pb-12">
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-white flex items-center gap-2">
              <Info className="text-emerald-500" /> Архивариус Гильдии
            </h2>
            <p className="text-slate-400 leading-relaxed">
              Доступ к данным Гильдии. Узнайте о безопасных маршрутах для караванов, слабых местах ночных монстров или последних разработках техно-кланов Севера и Юга.
            </p>
            <div className="p-6 bg-slate-900/50 border border-slate-800 rounded-2xl">
              <h4 className="font-bold text-white mb-3">Запросы Искателей:</h4>
              <ul className="space-y-2">
                <li className="flex items-center gap-2 text-sm text-slate-400 hover:text-emerald-400 cursor-pointer transition-colors">
                  <span className="w-1 h-1 bg-emerald-500 rounded-full"></span>
                  Как долго Маг Земли может находиться на Севере?
                </li>
                <li className="flex items-center gap-2 text-sm text-slate-400 hover:text-emerald-400 cursor-pointer transition-colors">
                  <span className="w-1 h-1 bg-emerald-500 rounded-full"></span>
                  Слабости монстров из Разломов
                </li>
                <li className="flex items-center gap-2 text-sm text-slate-400 hover:text-emerald-400 cursor-pointer transition-colors">
                  <span className="w-1 h-1 bg-emerald-500 rounded-full"></span>
                  Технологии скафандров кланов Огня
                </li>
              </ul>
            </div>
          </div>
          <div>
            <ChatInterface />
          </div>
        </section>

      </main>
    </div>
  );
};

export default App;