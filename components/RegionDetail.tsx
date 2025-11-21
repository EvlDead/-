import React from 'react';
import { RegionData, RegionType } from '../types';
import { Thermometer, Wind, Mountain, Droplets, Building2 } from 'lucide-react';

interface RegionDetailProps {
  region: RegionData;
  onBack: () => void;
}

const RegionDetail: React.FC<RegionDetailProps> = ({ region, onBack }) => {
  // Dynamic styles based on theme color
  const colors = {
    cyan: {
      bg: 'bg-cyan-950',
      text: 'text-cyan-100',
      accent: 'text-cyan-400',
      border: 'border-cyan-800',
      gradient: 'from-cyan-900 to-slate-950'
    },
    rose: {
      bg: 'bg-rose-950',
      text: 'text-rose-100',
      accent: 'text-rose-400',
      border: 'border-rose-800',
      gradient: 'from-rose-900 to-slate-950'
    },
    emerald: {
      bg: 'bg-emerald-950',
      text: 'text-emerald-100',
      accent: 'text-emerald-400',
      border: 'border-emerald-800',
      gradient: 'from-emerald-900 to-slate-950'
    }
  };

  const theme = colors[region.themeColor as keyof typeof colors] || colors.emerald;

  // Lore specific images for the "Mages" of the region based on new lore
  const getMageInfo = (type: RegionType) => {
    switch (type) {
      case RegionType.NORTH:
        return {
          title: "Маги Воды",
          desc: "Зависят от холода. Вне полюса живут 24 часа. Создают ледяную броню.",
          image: "https://i.pinimg.com/736x/07/d5/5d/07d55d5edee732f3ec859ebaafda5bb3.jpg"
        };
      case RegionType.SOUTH:
        return {
          title: "Маги Огня",
          desc: "Питаются теплом. Строят техномагические машины для войны с Севером.",
          image: "https://i.pinimg.com/736x/93/1e/1e/931e1ee7c9fe3cd9f318c773ce4fde80.jpg"
        };
      case RegionType.EQUATOR:
      default:
        return {
          title: "Маги Земли",
          desc: "Торговцы и связные. Живут на полюсах до 7 дней. Ведут караваны.",
          image: "https://i.pinimg.com/1200x/e9/2a/fd/e92afd01d8fcd884d98bcd37ae796e51.jpg"
        };
    }
  };

  const mageInfo = getMageInfo(region.id);

  return (
    <div className={`min-h-screen ${theme.bg} ${theme.text} transition-colors duration-500`}>
      {/* Hero Header */}
      <div className="relative h-80 w-full overflow-hidden">
        <div className={`absolute inset-0 bg-gradient-to-b ${theme.gradient} opacity-90 z-10`}></div>
        <img src={region.image} alt={region.name} className="w-full h-full object-cover opacity-60" />
        <div className="absolute bottom-0 left-0 p-8 z-20 w-full max-w-6xl mx-auto">
           <button 
            onClick={onBack}
            className="mb-4 text-sm opacity-70 hover:opacity-100 hover:underline flex items-center gap-2 transition-all"
          >
            &larr; Вернуться в Центр
          </button>
          <h1 className="text-5xl font-bold mb-2 tracking-tight">{region.name}</h1>
          <p className={`text-2xl font-light ${theme.accent}`}>{region.title}</p>
        </div>
      </div>

      <div className="max-w-6xl mx-auto p-8 grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Main Info */}
        <div className="lg:col-span-2 space-y-8">
          <section className={`p-6 rounded-2xl bg-black/20 border ${theme.border} backdrop-blur-sm`}>
            <h2 className={`text-xl font-bold mb-4 flex items-center gap-2 ${theme.accent}`}>
              <Mountain className="w-5 h-5" /> Ландшафт и Климат
            </h2>
            <p className="text-lg leading-relaxed mb-6">{region.description}</p>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="bg-white/5 p-4 rounded-lg">
                <div className="flex items-center gap-2 mb-2 opacity-70"><Wind className="w-4 h-4"/> Атмосфера</div>
                <p>{region.climate}</p>
              </div>
              <div className="bg-white/5 p-4 rounded-lg">
                <div className="flex items-center gap-2 mb-2 opacity-70"><Mountain className="w-4 h-4"/> Геология</div>
                <p>{region.landscape}</p>
              </div>
            </div>
          </section>

          {/* Major Cities */}
          {region.cities && region.cities.length > 0 && (
            <section>
               <h2 className={`text-2xl font-bold mb-6 ${theme.accent} border-b ${theme.border} pb-2 inline-block`}>
                Основные Города
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {region.cities.map((city, idx) => (
                  <div key={idx} className={`p-4 rounded-xl border ${theme.border} bg-white/5 hover:bg-white/10 transition-all`}>
                    <div className="flex items-center gap-2 mb-2">
                      <Building2 className={`w-4 h-4 ${theme.accent}`} />
                      <h3 className="font-bold text-lg">{city.name}</h3>
                    </div>
                    <p className="opacity-80 text-sm">{city.description}</p>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Encyclopedia Grid */}
          <section>
            <h2 className={`text-2xl font-bold mb-6 ${theme.accent} border-b ${theme.border} pb-2 inline-block`}>
              Эндемичная Флора и Фауна
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {region.entities.map((entity) => (
                <div key={entity.id} className={`group p-4 rounded-xl border ${theme.border} bg-white/5 hover:bg-white/10 transition-all`}>
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="font-bold text-lg">{entity.name}</h3>
                    <span className={`text-xs px-2 py-1 rounded-full uppercase tracking-wider ${entity.type === 'flora' ? 'bg-green-500/20 text-green-300' : 'bg-orange-500/20 text-orange-300'}`}>
                      {entity.type === 'flora' ? 'Растение' : 'Животное'}
                    </span>
                  </div>
                  <p className="opacity-80 text-sm">{entity.description}</p>
                </div>
              ))}
            </div>
          </section>
        </div>

        {/* Sidebar / Stats */}
        <div className="space-y-6">
            <div className={`p-6 rounded-2xl bg-black/20 border ${theme.border}`}>
              <h3 className="text-sm uppercase tracking-widest opacity-70 mb-4">Статус Региона</h3>
              <div className="space-y-4">
                <div>
                  <div className="flex justify-between mb-1 text-sm">
                    <span>Температура</span>
                    <span>{region.id === 'SOUTH' ? '450°C' : region.id === 'NORTH' ? '-40°C' : '22°C'}</span>
                  </div>
                  <div className="h-2 w-full bg-slate-800 rounded-full overflow-hidden">
                    <div 
                      className={`h-full ${region.id === 'NORTH' ? 'bg-cyan-500' : region.id === 'SOUTH' ? 'bg-orange-500' : 'bg-emerald-500'}`} 
                      style={{width: region.id === 'SOUTH' ? '95%' : region.id === 'NORTH' ? '20%' : '50%'}}
                    ></div>
                  </div>
                </div>
                <div>
                  <div className="flex justify-between mb-1 text-sm">
                    <span>Влажность</span>
                    <span>{region.id === 'SOUTH' ? '5%' : region.id === 'NORTH' ? '90%' : '60%'}</span>
                  </div>
                  <div className="h-2 w-full bg-slate-800 rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-blue-500" 
                      style={{width: region.id === 'SOUTH' ? '5%' : region.id === 'NORTH' ? '90%' : '60%'}}
                    ></div>
                  </div>
                </div>
                 <div>
                  <div className="flex justify-between mb-1 text-sm">
                    <span>Угроза Разлома</span>
                    <span>{region.id === 'EQUATOR' ? 'Низкая' : 'КРИТИЧЕСКАЯ'}</span>
                  </div>
                  <div className="h-2 w-full bg-slate-800 rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-red-500" 
                      style={{width: region.id === 'EQUATOR' ? '20%' : '95%'}}
                    ></div>
                  </div>
                </div>
              </div>
            </div>

            {/* Mages/Guardians Image Window */}
            <div className={`relative overflow-hidden rounded-2xl border-2 border-dashed ${theme.border} p-2 group transition-all hover:border-opacity-100 border-opacity-50`}>
                <div className="relative h-64 w-full rounded-xl overflow-hidden">
                    <img 
                      src={mageInfo.image} 
                      alt={mageInfo.title} 
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent opacity-90"></div>
                    <div className="absolute bottom-0 left-0 p-4 w-full">
                        <h3 className={`text-2xl font-bold ${theme.accent} mb-1 drop-shadow-md`}>{mageInfo.title}</h3>
                        <p className="text-sm text-slate-200 opacity-90 font-light">{mageInfo.desc}</p>
                    </div>
                </div>
            </div>
        </div>
      </div>
    </div>
  );
};

export default RegionDetail;