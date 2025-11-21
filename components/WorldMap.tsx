import React, { useState } from 'react';
import { MAP_LOCATIONS } from '../constants';
import { MapLocation, LocationType, DangerLevel } from '../types';
import { Shield, AlertTriangle, MapPin, Castle, Skull, Mountain } from 'lucide-react';

interface WorldMapProps {
  onBack: () => void;
}

const WorldMap: React.FC<WorldMapProps> = ({ onBack }) => {
  const [selectedLoc, setSelectedLoc] = useState<MapLocation | null>(null);
  const [hoveredDangerLevel, setHoveredDangerLevel] = useState<DangerLevel | null>(null);

  const getDangerColor = (level: DangerLevel) => {
    switch (level) {
      case DangerLevel.SAFE: return 'text-emerald-400 bg-emerald-900/50 border-emerald-500';
      case DangerLevel.LOW: return 'text-yellow-400 bg-yellow-900/50 border-yellow-500';
      case DangerLevel.MEDIUM: return 'text-orange-400 bg-orange-900/50 border-orange-500';
      case DangerLevel.HIGH: return 'text-red-500 bg-red-900/50 border-red-500';
      case DangerLevel.EXTREME: return 'text-purple-500 bg-purple-900/50 border-purple-500';
      default: return 'text-slate-400 bg-slate-800 border-slate-600';
    }
  };
  
  const getPinColor = (level: DangerLevel) => {
     switch (level) {
      case DangerLevel.SAFE: return '#34d399'; // emerald-400
      case DangerLevel.LOW: return '#facc15'; // yellow-400
      case DangerLevel.MEDIUM: return '#fb923c'; // orange-400
      case DangerLevel.HIGH: return '#ef4444'; // red-500
      case DangerLevel.EXTREME: return '#a855f7'; // purple-500
      default: return '#94a3b8';
    }
  }

  const legendItems = [
    { level: DangerLevel.SAFE, label: 'Безопасно', color: 'bg-emerald-400' },
    { level: DangerLevel.LOW, label: 'Низкая', color: 'bg-yellow-400' },
    { level: DangerLevel.MEDIUM, label: 'Средняя', color: 'bg-orange-400' },
    { level: DangerLevel.HIGH, label: 'Высокая', color: 'bg-red-500' },
    { level: DangerLevel.EXTREME, label: 'Смертельно', color: 'bg-purple-500' },
  ];

  return (
    <div className="min-h-screen bg-slate-950 p-4 md:p-8 flex flex-col">
      <div className="mb-6 flex items-center justify-between">
        <div>
          <button onClick={onBack} className="text-emerald-400 hover:underline mb-2 flex items-center gap-2">
            &larr; Назад в Центр
          </button>
          <h1 className="text-3xl font-bold text-white">Карта Аэлиса</h1>
          <p className="text-slate-400">Мониторинг активности Разломов и безопасных зон.</p>
        </div>
        
        {/* Legend */}
        <div className="hidden md:flex gap-4 text-xs bg-slate-900 p-3 rounded-lg border border-slate-800">
            {legendItems.map((item) => (
              <div 
                key={item.level}
                className={`flex items-center gap-2 cursor-pointer transition-all duration-300 ${hoveredDangerLevel && hoveredDangerLevel !== item.level ? 'opacity-30' : 'opacity-100 scale-105'}`}
                onMouseEnter={() => setHoveredDangerLevel(item.level)}
                onMouseLeave={() => setHoveredDangerLevel(null)}
              >
                <div className={`w-3 h-3 rounded-full ${item.color} shadow-[0_0_8px_rgba(0,0,0,0.5)]`}></div>
                <span className={hoveredDangerLevel === item.level ? 'text-white font-bold' : 'text-slate-400'}>
                  {item.label}
                </span>
              </div>
            ))}
        </div>
      </div>

      <div className="flex-1 relative bg-[#0f172a] rounded-2xl border border-slate-700 overflow-hidden shadow-2xl">
        {/* Stylized Map Background */}
        <div className="absolute inset-0 opacity-30 pointer-events-none">
           {/* North Gradient */}
           <div className="absolute top-0 left-0 w-full h-[25%] bg-gradient-to-b from-cyan-900 to-slate-900"></div>
           {/* South Gradient */}
           <div className="absolute bottom-0 left-0 w-full h-[25%] bg-gradient-to-t from-rose-900 to-slate-900"></div>
           {/* Equator Landmass hint */}
           <div className="absolute top-[35%] left-0 w-full h-[30%] bg-emerald-900/20 blur-3xl"></div>
           
           {/* Grid Lines */}
           <div className="absolute inset-0 bg-[linear-gradient(to_right,#1e293b_1px,transparent_1px),linear-gradient(to_bottom,#1e293b_1px,transparent_1px)] bg-[size:4rem_4rem] opacity-20"></div>
        </div>

        {/* Map Container */}
        <div className="absolute inset-0 p-8">
          {MAP_LOCATIONS.map((loc) => {
            const isDimmed = hoveredDangerLevel && hoveredDangerLevel !== loc.dangerLevel;
            const isHighlighted = hoveredDangerLevel === loc.dangerLevel;

            return (
              <div
                key={loc.id}
                className={`absolute transform -translate-x-1/2 -translate-y-1/2 cursor-pointer group transition-all duration-500 ease-in-out ${isDimmed ? 'opacity-20 grayscale scale-75' : 'opacity-100'}`}
                style={{ left: `${loc.x}%`, top: `${loc.y}%`, zIndex: isHighlighted ? 50 : 10 }}
                onClick={() => setSelectedLoc(loc)}
              >
                {/* Marker Icon */}
                <div 
                  className={`relative transition-all duration-300 ${isHighlighted ? 'scale-150 drop-shadow-[0_0_15px_rgba(255,255,255,0.5)]' : 'group-hover:scale-125 drop-shadow-[0_0_10px_rgba(0,0,0,0.8)]'}`}
                  style={{ color: getPinColor(loc.dangerLevel) }}
                >
                  {loc.type === 'TOWER' && <Castle size={40} className={!isDimmed ? "animate-pulse" : ""} />}
                  {loc.type === 'CITY' && <Shield size={24} />}
                  {loc.type === 'CAVE' && <Skull size={24} />}
                </div>

                {/* Simple Tooltip on Hover (hidden if dimmed) */}
                {!isDimmed && (
                  <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-2 py-1 bg-black/80 text-white text-xs rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none z-20">
                    {loc.name}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Region Labels */}
        <div className="absolute top-4 left-4 text-cyan-500/50 font-bold text-4xl uppercase pointer-events-none tracking-widest">Север</div>
        <div className="absolute bottom-4 right-4 text-rose-500/50 font-bold text-4xl uppercase pointer-events-none tracking-widest">Юг</div>
        
        {/* Detail Panel Overlay */}
        {selectedLoc && (
          <div className="absolute top-4 right-4 w-80 bg-slate-900/95 backdrop-blur border border-slate-700 rounded-xl p-6 shadow-xl z-30 transition-all animate-in slide-in-from-right-10 fade-in">
            <div className="flex justify-between items-start mb-4">
              <h3 className="text-xl font-bold text-white">{selectedLoc.name}</h3>
              <button onClick={() => setSelectedLoc(null)} className="text-slate-400 hover:text-white">✕</button>
            </div>
            
            <div className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold border mb-4 ${getDangerColor(selectedLoc.dangerLevel)}`}>
              <AlertTriangle size={12} />
              УРОВЕНЬ УГРОЗЫ: {selectedLoc.dangerLevel === 'SAFE' ? 'БЕЗОПАСНО' : 
                               selectedLoc.dangerLevel === 'LOW' ? 'НИЗКИЙ' :
                               selectedLoc.dangerLevel === 'MEDIUM' ? 'СРЕДНИЙ' :
                               selectedLoc.dangerLevel === 'HIGH' ? 'ВЫСОКИЙ' : 'СМЕРТЕЛЬНО'}
            </div>

            <p className="text-slate-300 text-sm leading-relaxed mb-4">
              {selectedLoc.description}
            </p>
            
            {selectedLoc.type === 'CAVE' && (
              <div className="bg-red-950/30 p-3 rounded border border-red-900/50 text-xs text-red-200">
                Внимание: Вход в подземелье рекомендуется только в составе группы Гильдии Искателей.
              </div>
            )}
            
            {selectedLoc.type === 'CITY' && (
               <div className="bg-emerald-950/30 p-3 rounded border border-emerald-900/50 text-xs text-emerald-200">
                Зона под защитой Купола Ветра. Безопасно для всех рас.
              </div>
            )}
             {selectedLoc.type === 'TOWER' && (
               <div className="bg-cyan-950/30 p-3 rounded border border-cyan-900/50 text-xs text-cyan-200">
                Центр управления климатом. Доступ только для Магов Ветра.
              </div>
            )}

          </div>
        )}
      </div>
    </div>
  );
};

export default WorldMap;