
import React from 'react';
// Added Sparkles to the import list
import { BarChart3, ChevronRight, Filter, Users, Heart, Wallet, Sparkles } from 'lucide-react';

const AdminReports: React.FC = () => {
  // Dados simulados de relatórios
  const reports = [
    { id: '1', cell: 'Boas Novas', leader: 'Ricardo', date: '15/05', attendees: 12, visitors: 2, decisions: 1, offerings: 150 },
    { id: '2', cell: 'Videira Sul', leader: 'Ana', date: '16/05', attendees: 8, visitors: 0, decisions: 0, offerings: 45 },
    { id: '3', cell: 'Esperança', leader: 'Marcos', date: '15/05', attendees: 15, visitors: 5, decisions: 3, offerings: 210 },
  ];

  return (
    <div className="space-y-6 pb-10">
      <header className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold text-indigo-900">Relatórios Gerais</h2>
          <p className="text-gray-500 text-sm">Visão panorâmica da igreja.</p>
        </div>
        <button className="p-2 bg-indigo-100 text-indigo-700 rounded-xl">
          <Filter size={20} />
        </button>
      </header>

      {/* Summary Cards */}
      <div className="grid grid-cols-3 gap-2">
        <div className="bg-white p-3 rounded-2xl border border-gray-100 shadow-sm text-center">
          <div className="text-indigo-600 font-bold text-lg">35</div>
          <div className="text-[10px] text-gray-400 font-bold uppercase">Total</div>
        </div>
        <div className="bg-white p-3 rounded-2xl border border-gray-100 shadow-sm text-center">
          <div className="text-emerald-600 font-bold text-lg">7</div>
          <div className="text-[10px] text-gray-400 font-bold uppercase">Visitas</div>
        </div>
        <div className="bg-white p-3 rounded-2xl border border-gray-100 shadow-sm text-center">
          <div className="text-purple-600 font-bold text-lg">4</div>
          <div className="text-[10px] text-gray-400 font-bold uppercase">Almas</div>
        </div>
      </div>

      <div className="space-y-3">
        <h3 className="text-xs font-bold text-gray-400 uppercase tracking-widest pl-2">Relatórios da Semana</h3>
        {reports.map((r) => (
          <div key={r.id} className="bg-white p-5 rounded-3xl border border-gray-100 shadow-sm space-y-3">
            <div className="flex justify-between items-start">
              <div>
                <span className="text-[10px] font-bold text-indigo-600 block uppercase">Célula {r.cell}</span>
                <h4 className="font-bold text-gray-800">Líder: {r.leader}</h4>
              </div>
              <span className="text-xs bg-gray-100 px-2 py-1 rounded-lg text-gray-500">{r.date}</span>
            </div>
            
            <div className="grid grid-cols-4 gap-2 pt-2">
              <div className="flex flex-col items-center">
                <Users size={14} className="text-gray-400 mb-1" />
                <span className="text-xs font-bold">{r.attendees}</span>
              </div>
              <div className="flex flex-col items-center">
                <Heart size={14} className="text-emerald-400 mb-1" />
                <span className="text-xs font-bold">{r.visitors}</span>
              </div>
              <div className="flex flex-col items-center">
                <Sparkles size={14} className="text-purple-400 mb-1" />
                <span className="text-xs font-bold">{r.decisions}</span>
              </div>
              <div className="flex flex-col items-center">
                <Wallet size={14} className="text-indigo-400 mb-1" />
                <span className="text-xs font-bold">R${r.offerings}</span>
              </div>
            </div>

            <button className="w-full mt-2 py-2 text-indigo-700 font-bold text-xs flex items-center justify-center gap-1 border-t border-gray-50 pt-3">
              Ver Detalhes e Observações <ChevronRight size={14} />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AdminReports;
