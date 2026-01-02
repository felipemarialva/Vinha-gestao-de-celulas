
import React, { useState } from 'react';
import { MOCK_CELLS } from '../constants';
import { MapPin, Phone, Calendar, Clock, Navigation, Plus, Save, X } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const CellMap: React.FC = () => {
  const { isAdmin } = useAuth();
  const [view, setView] = useState<'list' | 'map'>('list');
  const [isAdding, setIsAdding] = useState(false);

  return (
    <div className="space-y-6 h-full flex flex-col">
      <header className="flex justify-between items-end">
        <div>
          <h2 className="text-2xl font-bold text-indigo-900">Rede de Células</h2>
          <p className="text-gray-500 text-sm">Crescendo através de lares.</p>
        </div>
        <div className="flex items-center gap-2">
          {isAdmin && (
            <button 
              onClick={() => setIsAdding(true)}
              className="p-2 bg-indigo-700 text-white rounded-xl shadow-md"
            >
              <Plus size={20} />
            </button>
          )}
          <div className="flex bg-gray-200 p-1 rounded-xl">
            <button 
              onClick={() => setView('list')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-colors ${view === 'list' ? 'bg-white text-indigo-700 shadow-sm' : 'text-gray-500'}`}
            >
              LISTA
            </button>
            <button 
              onClick={() => setView('map')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-colors ${view === 'map' ? 'bg-white text-indigo-700 shadow-sm' : 'text-gray-500'}`}
            >
              MAPA
            </button>
          </div>
        </div>
      </header>

      {/* Admin Add Cell Modal */}
      {isAdding && (
        <div className="fixed inset-0 z-[60] bg-black/50 flex items-center justify-center p-6 animate-in fade-in">
          <div className="bg-white w-full max-w-sm rounded-[40px] p-8 space-y-6 animate-in zoom-in duration-300">
            <div className="flex justify-between items-center">
              <h3 className="text-xl font-bold text-gray-800">Nova Célula</h3>
              <button onClick={() => setIsAdding(false)} className="p-2 bg-gray-100 rounded-full text-gray-400">
                <X size={20} />
              </button>
            </div>
            <div className="space-y-3">
              <input type="text" placeholder="Nome da Célula" className="w-full bg-gray-50 border-none rounded-2xl px-5 py-3 focus:ring-2 focus:ring-indigo-500" />
              <input type="text" placeholder="Nome do Líder" className="w-full bg-gray-50 border-none rounded-2xl px-5 py-3 focus:ring-2 focus:ring-indigo-500" />
              <input type="text" placeholder="Endereço Completo" className="w-full bg-gray-50 border-none rounded-2xl px-5 py-3 focus:ring-2 focus:ring-indigo-500" />
              <div className="flex gap-2">
                <input type="text" placeholder="Dia" className="flex-1 bg-gray-50 border-none rounded-2xl px-5 py-3 focus:ring-2 focus:ring-indigo-500" />
                <input type="text" placeholder="Hora" className="w-24 bg-gray-50 border-none rounded-2xl px-5 py-3 focus:ring-2 focus:ring-indigo-500" />
              </div>
            </div>
            <button className="w-full py-4 bg-indigo-700 text-white font-bold rounded-2xl flex items-center justify-center gap-2 shadow-lg">
              <Save size={20} /> CADASTRAR CÉLULA
            </button>
          </div>
        </div>
      )}

      {view === 'map' ? (
        <div className="flex-1 bg-gray-200 rounded-3xl overflow-hidden relative min-h-[400px]">
          <div className="absolute inset-0 flex items-center justify-center text-gray-400 flex-col gap-2 p-10 text-center">
             <MapPin size={48} className="opacity-20" />
             <p className="font-medium text-sm">Visualização de Mapa Ativa</p>
          </div>
          <div className="absolute top-1/4 left-1/3 w-4 h-4 bg-indigo-600 rounded-full border-2 border-white shadow-lg animate-pulse" />
          <div className="absolute bottom-1/3 right-1/4 w-4 h-4 bg-emerald-600 rounded-full border-2 border-white shadow-lg" />
        </div>
      ) : (
        <div className="space-y-4">
          {MOCK_CELLS.map((cell) => (
            <div key={cell.id} className="bg-white p-5 rounded-3xl shadow-sm border border-gray-100 space-y-4">
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="font-bold text-gray-800 text-lg">{cell.name}</h3>
                  <div className="flex items-center gap-1 text-indigo-600 text-xs font-bold mt-1">
                    <MapPin size={12} /> {cell.address}
                  </div>
                </div>
                {isAdmin && <button className="p-2 text-indigo-700 font-bold text-[10px] uppercase">Editar</button>}
              </div>
              
              <div className="flex gap-4">
                <div className="flex items-center gap-2 text-gray-600 text-xs font-medium">
                  <Calendar size={14} className="text-gray-400" />
                  {cell.meetingDay}
                </div>
                <div className="flex items-center gap-2 text-gray-600 text-xs font-medium">
                  <Clock size={14} className="text-gray-400" />
                  {cell.meetingTime}
                </div>
              </div>

              <div className="flex items-center justify-between pt-2">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 bg-gray-200 rounded-full overflow-hidden border border-white shadow-sm">
                    <img src={`https://picsum.photos/seed/${cell.id}/100/100`} alt="Leader" />
                  </div>
                  <span className="text-sm font-bold text-gray-700">{cell.leader}</span>
                </div>
                <button className="flex items-center gap-2 text-emerald-600 font-bold text-xs bg-emerald-50 px-4 py-2 rounded-xl">
                  <Phone size={14} /> Contato
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default CellMap;
