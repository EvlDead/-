import React from 'react';
import {
  Radar,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  ResponsiveContainer,
  Tooltip
} from 'recharts';

const data = [
  { subject: 'Температура (С)', A: 120, fullMark: 150 },
  { subject: 'Влажность (%)', A: 98, fullMark: 100 },
  { subject: 'Сейсмо-активность', A: 86, fullMark: 100 },
  { subject: 'Магнитное поле', A: 99, fullMark: 100 },
  { subject: 'Уровень Пепла', A: 65, fullMark: 100 },
  { subject: 'Уровень Океана', A: 85, fullMark: 100 },
];

const BalanceChart: React.FC = () => {
  return (
    <div className="h-64 w-full bg-slate-900/50 rounded-xl border border-slate-800 p-4 backdrop-blur-sm">
      <h3 className="text-emerald-400 text-sm font-mono mb-2 tracking-wider uppercase">Мониторинг Стабильности</h3>
      <ResponsiveContainer width="100%" height="100%">
        <RadarChart cx="50%" cy="50%" outerRadius="80%" data={data}>
          <PolarGrid stroke="#334155" />
          <PolarAngleAxis dataKey="subject" tick={{ fill: '#94a3b8', fontSize: 10 }} />
          <PolarRadiusAxis angle={30} domain={[0, 150]} tick={false} axisLine={false} />
          <Radar
            name="Aelis"
            dataKey="A"
            stroke="#10b981"
            fill="#10b981"
            fillOpacity={0.3}
          />
          <Tooltip 
            contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', color: '#f1f5f9' }}
            itemStyle={{ color: '#10b981' }}
          />
        </RadarChart>
      </ResponsiveContainer>
    </div>
  );
};

export default BalanceChart;
