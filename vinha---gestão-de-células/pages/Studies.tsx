
import React, { useState } from 'react';
import { MOCK_STUDIES } from '../constants';
// Added Shield to the imports to fix the error on line 73
import { ChevronDown, ChevronUp, Star, CheckCircle2, Plus, Save, X, Edit2, Trash2, Shield } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { Study } from '../types';

const Studies: React.FC = () => {
  const { isAdmin } = useAuth();
  const [expandedId, setExpandedId] = useState<number | null>(1);
  const [isAdding, setIsAdding] = useState(false);
  const [editingStudy, setEditingStudy] = useState<Study | null>(null);
  const [search, setSearch] = useState('');

  const filteredStudies = MOCK_STUDIES.filter(s => 
    s.theme.toLowerCase().includes(search.toLowerCase()) || 
    s.bibleBase.toLowerCase().includes(search.toLowerCase())
  );

  const handleEdit = (study: Study) => {
    setEditingStudy(study);
  };

  return (
    <div className="space-y-6 pb-20">
      <header className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold text-[#632483]">Estudos Semanais</h2>
          <p className="text-gray-500 text-sm italic">Alimento espiritual para a videira.</p>
        </div>
        {isAdmin && (
          <button 
            onClick={() => setIsAdding(true)}
            className="w-14 h-14 bg-gradient-to-br from-[#632483] to-[#91C13E] text-white rounded-2xl shadow-xl active:scale-90 transition-all flex items-center justify-center"
          >
            <Plus size={28} />
          </button>
        )}
      </header>

      {/* Modal de Adição/Edição */}
      {(isAdding || editingStudy) && (
        <div className="fixed inset-0 z-[60] bg-black/60 flex items-end animate-in fade-in backdrop-blur-sm">
          <div className="bg-white w-full max-w-md mx-auto rounded-t-[3rem] p-8 space-y-6 animate-in slide-in-from-bottom duration-500 max-h-[90vh] overflow-y-auto shadow-2xl">
            <div className="flex justify-between items-center">
              <h3 className="text-xl font-black text-[#632483] italic tracking-tighter uppercase">
                {editingStudy ? 'Editar Estudo' : 'Novo Estudo'}
              </h3>
              <button 
                onClick={() => { setIsAdding(false); setEditingStudy(null); }} 
                className="p-2 bg-gray-100 rounded-full text-gray-400"
              >
                <X size={20} />
              </button>
            </div>
            
            <div className="space-y-4">
              <div>
                <label className="text-[10px] font-black text-gray-400 uppercase ml-2">Tema do Estudo</label>
                <input defaultValue={editingStudy?.theme} type="text" placeholder="Ex: Permanecendo no Fruto" className="w-full bg-gray-50 border-none rounded-2xl px-5 py-4 focus:ring-2 focus:ring-[#632483] shadow-inner" />
              </div>
              <div>
                <label className="text-[10px] font-black text-gray-400 uppercase ml-2">Base Bíblica</label>
                <input defaultValue={editingStudy?.bibleBase} type="text" placeholder="João 15:1-10" className="w-full bg-gray-50 border-none rounded-2xl px-5 py-4 focus:ring-2 focus:ring-[#632483] shadow-inner" />
              </div>
              <div>
                <label className="text-[10px] font-black text-gray-400 uppercase ml-2">Introdução</label>
                <textarea defaultValue={editingStudy?.intro} placeholder="Texto de introdução..." rows={3} className="w-full bg-gray-50 border-none rounded-2xl px-5 py-4 focus:ring-2 focus:ring-[#632483] shadow-inner" />
              </div>
              
              <div className="bg-[#91C13E]/10 p-5 rounded-[2rem] border border-[#91C13E]/20">
                 <span className="text-[10px] font-black text-[#632483] uppercase tracking-[0.2em] flex items-center gap-1 mb-2">
                   <Shield size={12} /> Painel de Gestão
                 </span>
                 <p className="text-[11px] text-gray-600 font-medium italic leading-relaxed">As alterações feitas aqui serão refletidas instantaneamente para todos os membros da igreja.</p>
              </div>
            </div>

            <button className="w-full py-5 bg-gradient-to-r from-[#632483] to-[#91C13E] text-white font-black rounded-3xl flex items-center justify-center gap-2 shadow-xl uppercase tracking-widest text-xs">
              <Save size={20} /> {editingStudy ? 'ATUALIZAR ESTUDO' : 'SALVAR NOVO ESTUDO'}
            </button>
          </div>
        </div>
      )}

      <div className="relative group">
        <input 
          type="text"
          placeholder="Buscar tema ou versículo..."
          className="w-full px-6 py-4 rounded-2xl border border-gray-100 bg-white shadow-sm focus:outline-none focus:ring-2 focus:ring-[#632483] transition-all"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      <div className="space-y-4">
        {filteredStudies.map((study) => (
          <div key={study.id} className="bg-white rounded-[2.5rem] shadow-sm border border-gray-100 overflow-hidden transition-all hover:shadow-md">
            <div className="p-5 flex items-center justify-between">
              <button 
                onClick={() => setExpandedId(expandedId === study.id ? null : study.id)}
                className="flex-1 flex items-center gap-4 text-left"
              >
                <div className="w-12 h-12 bg-gradient-to-br from-[#632483]/10 to-[#91C13E]/10 text-[#632483] rounded-2xl flex items-center justify-center font-black">
                  {study.week}
                </div>
                <div>
                  <h4 className="font-black text-gray-800 tracking-tight">{study.theme}</h4>
                  <span className="text-xs text-[#91C13E] font-bold uppercase tracking-widest">{study.bibleBase}</span>
                </div>
              </button>
              
              <div className="flex items-center gap-2">
                {isAdmin && (
                  <button 
                    onClick={() => handleEdit(study)}
                    className="p-2 text-gray-400 hover:text-[#632483] transition-colors"
                  >
                    <Edit2 size={18} />
                  </button>
                )}
                <button 
                   onClick={() => setExpandedId(expandedId === study.id ? null : study.id)}
                   className="p-2 text-gray-300"
                >
                  {expandedId === study.id ? <ChevronUp size={24} /> : <ChevronDown size={24} />}
                </button>
              </div>
            </div>

            {expandedId === study.id && (
              <div className="px-6 pb-6 animate-in slide-in-from-top-2 border-t border-gray-50 pt-6">
                <div className="space-y-6">
                  <div>
                    <h5 className="text-[10px] font-black text-[#632483] uppercase tracking-[0.2em] mb-3">Introdução Pastoral</h5>
                    <p className="text-gray-600 text-sm leading-relaxed italic">{study.intro}</p>
                  </div>

                  <div className="bg-gray-50 p-5 rounded-[2rem] border border-gray-100 shadow-inner">
                    <h5 className="text-[10px] font-black text-gray-800 flex items-center gap-2 mb-4 uppercase tracking-[0.15em]">
                      <Star size={14} className="text-[#91C13E] fill-[#91C13E]" /> 
                      Perguntas para a Célula
                    </h5>
                    <ul className="space-y-4">
                      {study.questions.map((q, idx) => (
                        <li key={idx} className="text-sm text-gray-600 font-medium bg-white p-4 rounded-xl border border-gray-100 shadow-sm">
                          "{q}"
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="flex gap-3">
                    <button className="flex-1 py-4 bg-gradient-to-r from-[#91C13E] to-[#7eb12a] text-white font-black rounded-2xl flex items-center justify-center gap-2 shadow-lg uppercase tracking-widest text-[10px]">
                      <CheckCircle2 size={18} /> Marcar como Concluído
                    </button>
                    {isAdmin && (
                      <button className="p-4 bg-red-50 text-red-500 rounded-2xl hover:bg-red-100 transition-colors">
                        <Trash2 size={20} />
                      </button>
                    )}
                  </div>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default Studies;
