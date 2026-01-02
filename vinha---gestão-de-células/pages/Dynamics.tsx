
import React, { useState } from 'react';
import { MOCK_DYNAMICS } from '../constants';
import { ChevronDown, ChevronUp, Play, Star, Clock, ListChecks, Info, Plus, X, Save, Edit2, Trash2 } from 'lucide-react';
import { Dynamic } from '../types';
import { useAuth } from '../context/AuthContext';

const Dynamics: React.FC = () => {
  const { isAdmin } = useAuth();
  const [expandedId, setExpandedId] = useState<number | null>(null);
  const [filter, setFilter] = useState<'Todos' | 'Quebra-gelo' | 'Comunhão' | 'Evangelismo' | 'Discipulado'>('Todos');
  const [isAdding, setIsAdding] = useState(false);
  const [editingDyn, setEditingDyn] = useState<Dynamic | null>(null);

  const filteredDynamics = filter === 'Todos' 
    ? MOCK_DYNAMICS 
    : MOCK_DYNAMICS.filter(d => d.theme === filter);

  const getThemeColor = (theme: string) => {
    switch (theme) {
      case 'Quebra-gelo': return 'bg-blue-100 text-blue-700';
      case 'Comunhão': return 'bg-[#91C13E]/10 text-[#91C13E]';
      case 'Evangelismo': return 'bg-orange-100 text-orange-700';
      case 'Discipulado': return 'bg-[#632483]/10 text-[#632483]';
      default: return 'bg-gray-100 text-gray-700';
    }
  };

  return (
    <div className="space-y-6 pb-24">
      <header className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-black text-[#632483] uppercase italic">Dinâmicas</h2>
          <p className="text-gray-500 text-xs font-bold uppercase tracking-widest">Atividades Práticas de Célula</p>
        </div>
        {isAdmin && (
          <button 
            onClick={() => setIsAdding(true)}
            className="w-14 h-14 bg-gradient-to-br from-[#91C13E] to-[#632483] text-white rounded-2xl shadow-xl active:scale-95 transition-all flex items-center justify-center"
          >
            <Plus size={28} />
          </button>
        )}
      </header>

      {/* Modal de Gestão (Adição/Edição) */}
      {(isAdding || editingDyn) && (
        <div className="fixed inset-0 z-[60] bg-black/60 flex items-end animate-in fade-in backdrop-blur-sm">
          <div className="bg-white w-full max-w-md mx-auto rounded-t-[3rem] p-8 space-y-6 animate-in slide-in-from-bottom duration-500 max-h-[90vh] overflow-y-auto shadow-2xl">
            <div className="flex justify-between items-center">
              <h3 className="text-xl font-black text-[#632483] uppercase tracking-tighter italic">
                {editingDyn ? 'Editar Dinâmica' : 'Nova Dinâmica'}
              </h3>
              <button 
                onClick={() => { setIsAdding(false); setEditingDyn(null); }} 
                className="p-2 bg-gray-100 rounded-full text-gray-400"
              >
                <X size={20} />
              </button>
            </div>
            
            <div className="space-y-4">
              <input defaultValue={editingDyn?.name} type="text" placeholder="Nome da Atividade" className="w-full bg-gray-50 border-none rounded-2xl px-5 py-4 focus:ring-2 focus:ring-[#632483] shadow-inner" />
              <select defaultValue={editingDyn?.theme} className="w-full bg-gray-50 border-none rounded-2xl px-5 py-4 focus:ring-2 focus:ring-[#632483] shadow-inner font-bold text-gray-500 text-sm">
                <option value="Quebra-gelo">Quebra-gelo</option>
                <option value="Comunhão">Comunhão</option>
                <option value="Evangelismo">Evangelismo</option>
                <option value="Discipulado">Discipulado</option>
              </select>
              <textarea defaultValue={editingDyn?.objective} placeholder="Objetivo Espiritual" rows={2} className="w-full bg-gray-50 border-none rounded-2xl px-5 py-4 focus:ring-2 focus:ring-[#632483] shadow-inner" />
              <textarea defaultValue={editingDyn?.steps.join('\n')} placeholder="Passo a Passo (uma instrução por linha)" rows={4} className="w-full bg-gray-50 border-none rounded-2xl px-5 py-4 focus:ring-2 focus:ring-[#632483] shadow-inner" />
            </div>

            <button className="w-full py-5 bg-gradient-to-r from-[#632483] to-[#91C13E] text-white font-black rounded-3xl flex items-center justify-center gap-2 shadow-xl uppercase tracking-widest text-[10px]">
              <Save size={20} /> {editingDyn ? 'ATUALIZAR DINÂMICA' : 'SALVAR DINÂMICA'}
            </button>
          </div>
        </div>
      )}

      {/* Filter Tabs */}
      <div className="flex gap-2 overflow-x-auto pb-4 scrollbar-hide">
        {['Todos', 'Quebra-gelo', 'Comunhão', 'Evangelismo', 'Discipulado'].map((t) => (
          <button
            key={t}
            onClick={() => setFilter(t as any)}
            className={`px-5 py-3 rounded-2xl text-[10px] font-black uppercase tracking-widest whitespace-nowrap transition-all ${
              filter === t 
                ? 'bg-gradient-to-r from-[#632483] to-[#7B3A99] text-white shadow-lg scale-105' 
                : 'bg-white text-gray-400 border border-gray-100 shadow-sm'
            }`}
          >
            {t}
          </button>
        ))}
      </div>

      <div className="space-y-4">
        {filteredDynamics.map((dyn) => (
          <div key={dyn.id} className="bg-white rounded-[2.5rem] shadow-sm border border-gray-100 overflow-hidden transition-all hover:shadow-md">
            <div className="p-5 flex items-center justify-between">
              <button 
                onClick={() => setExpandedId(expandedId === dyn.id ? null : dyn.id)}
                className="flex-1 flex items-center gap-4 text-left"
              >
                <div className={`w-12 h-12 rounded-2xl flex items-center justify-center font-black ${getThemeColor(dyn.theme)} shadow-inner`}>
                  {dyn.id}
                </div>
                <div>
                  <h4 className="font-black text-gray-800 tracking-tight">{dyn.name}</h4>
                  <span className={`text-[9px] px-2 py-0.5 rounded-lg font-black uppercase tracking-widest ${getThemeColor(dyn.theme)}`}>
                    {dyn.theme}
                  </span>
                </div>
              </button>
              
              <div className="flex items-center gap-2">
                {isAdmin && (
                  <button 
                    onClick={() => setEditingDyn(dyn)}
                    className="p-2 text-gray-300 hover:text-[#632483] transition-colors"
                  >
                    <Edit2 size={18} />
                  </button>
                )}
                <button 
                  onClick={() => setExpandedId(expandedId === dyn.id ? null : dyn.id)}
                  className="p-2 text-gray-300"
                >
                  {expandedId === dyn.id ? <ChevronUp size={24} /> : <ChevronDown size={24} />}
                </button>
              </div>
            </div>

            {expandedId === dyn.id && (
              <div className="px-6 pb-6 animate-in slide-in-from-top-2 border-t border-gray-50 pt-6">
                <div className="space-y-6">
                  <div className="flex items-start gap-3">
                    <Info size={18} className="text-[#632483] mt-0.5" />
                    <div>
                      <h5 className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1">Objetivo Espiritual</h5>
                      <p className="text-gray-700 text-sm leading-relaxed italic font-medium">"{dyn.objective}"</p>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="bg-gray-50 p-4 rounded-2xl flex flex-col gap-1 shadow-inner">
                      <span className="text-[9px] font-black text-gray-400 uppercase tracking-widest">Tempo Sugerido</span>
                      <div className="flex items-center gap-2 text-sm font-black text-[#632483]">
                        <Clock size={14} className="text-[#91C13E]" /> {dyn.estimatedTime}
                      </div>
                    </div>
                    <div className="bg-gray-50 p-4 rounded-2xl flex flex-col gap-1 shadow-inner">
                      <span className="text-[9px] font-black text-gray-400 uppercase tracking-widest">Base Bíblica</span>
                      <div className="flex items-center gap-2 text-[11px] font-black text-[#632483]">
                        <Star size={14} className="text-[#91C13E] fill-[#91C13E]" /> {dyn.biblicalContext}
                      </div>
                    </div>
                  </div>

                  <div>
                    <h5 className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-3 flex items-center gap-2">
                      <ListChecks size={16} className="text-[#91C13E]" /> Materiais
                    </h5>
                    <div className="flex flex-wrap gap-2">
                      {dyn.materials.map((m, i) => (
                        <span key={i} className="text-[10px] bg-[#632483]/5 text-[#632483] px-3 py-1.5 rounded-xl font-black uppercase tracking-tighter">
                          {m}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-4">
                    <h5 className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-3 flex items-center gap-2">
                      <Play size={16} className="text-[#632483]" /> Instruções de Execução
                    </h5>
                    <div className="space-y-3">
                      {dyn.steps.map((step, idx) => (
                        <div key={idx} className="flex gap-4 text-gray-600 text-sm bg-gray-50 p-4 rounded-2xl border border-gray-100 group hover:bg-white transition-colors">
                          <span className="w-6 h-6 min-w-[24px] bg-gradient-to-br from-[#632483] to-[#7B3A99] text-white rounded-lg flex items-center justify-center text-[10px] font-black shadow-md">
                            {idx + 1}
                          </span>
                          <p className="leading-relaxed font-medium">{step}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                  
                  {isAdmin && (
                    <div className="pt-6 border-t border-gray-50">
                      <button className="w-full py-4 bg-red-50 text-red-500 rounded-2xl font-black uppercase text-[10px] tracking-widest flex items-center justify-center gap-2 hover:bg-red-100 transition-colors">
                        <Trash2 size={16} /> Excluir Dinâmica permanentemente
                      </button>
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default Dynamics;
