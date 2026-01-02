
import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Calendar, ChevronRight, Quote, Heart, Send, Sparkles, Play, Shield, BarChart3, PlusCircle, X, Save, BookOpen, Users } from 'lucide-react';
import { geminiService } from '../services/gemini';
import { Devotional, UserRole } from '../types';
import { useAuth } from '../context/AuthContext';

const Dashboard: React.FC = () => {
  const navigate = useNavigate();
  const { user, isAdmin, isLeader } = useAuth();
  const [devotional, setDevotional] = useState<Devotional | null>(null);
  const [loading, setLoading] = useState(true);
  const [isAddingDevotional, setIsAddingDevotional] = useState(false);

  useEffect(() => {
    const fetchDevotional = async () => {
      const data = await geminiService.generateDailyDevotional();
      setDevotional(data);
      setLoading(false);
    };
    fetchDevotional();
  }, []);

  return (
    <div className="space-y-6">
      {/* Welcome Section */}
      <section className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100">
        <div className="flex justify-between items-start">
          <div>
            <h2 className="text-2xl font-bold text-gray-800">Olá, <span className="text-[#632483]">{user?.name}</span>!</h2>
            <p className="text-gray-500 mt-1">
              Papel: <span className="font-bold text-[#632483]">{user?.role}</span>
            </p>
          </div>
          {isAdmin && <Shield className="text-[#632483]" size={24} />}
        </div>
        
        <div className="mt-6 flex gap-4 overflow-x-auto pb-2 scrollbar-hide">
          <div className="bg-[#91C13E]/10 p-4 rounded-2xl min-w-[140px] border border-[#91C13E]/20">
            <div className="text-[#91C13E] font-black text-2xl">12</div>
            <div className="text-gray-600 text-[10px] font-bold uppercase tracking-wider">Células Ativas</div>
          </div>
          <div className="bg-[#632483]/10 p-4 rounded-2xl min-w-[140px] border border-[#632483]/20">
            <div className="text-[#632483] font-black text-2xl">154</div>
            <div className="text-gray-600 text-[10px] font-bold uppercase tracking-wider">Membros Totais</div>
          </div>
        </div>
      </section>

      {/* Admin/Leader Actions */}
      {(isAdmin || isLeader) && (
        <section className="grid grid-cols-2 gap-4">
          {isLeader && (
            <button 
              onClick={() => navigate('/reports')}
              className="bg-gradient-to-r from-[#632483] to-[#7B3A99] text-white p-5 rounded-[2.5rem] shadow-lg flex flex-col items-center gap-2 hover:opacity-90 transition-all active:scale-95"
            >
              <Send size={24} />
              <span className="text-xs font-black uppercase tracking-widest">Enviar Relatório</span>
            </button>
          )}
          {isAdmin && (
            <button 
              onClick={() => navigate('/admin/reports')}
              className="bg-gradient-to-r from-[#91C13E] to-[#7eb12a] text-white p-5 rounded-[2.5rem] shadow-lg flex flex-col items-center gap-2 hover:opacity-90 transition-all active:scale-95"
            >
              <BarChart3 size={24} className="text-[#632483]" />
              <span className="text-xs font-black uppercase tracking-widest text-[#632483]">Ver Relatórios</span>
            </button>
          )}
        </section>
      )}

      {/* Devotional Card */}
      <section className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="bg-gradient-to-r from-[#632483] to-[#91C13E] p-4 text-white flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Heart size={18} />
            <span className="font-bold">Devocional do Dia</span>
          </div>
          <span className="text-[10px] font-bold uppercase tracking-widest opacity-80">{devotional?.date || 'Carregando...'}</span>
        </div>
        <div className="p-6">
          {loading ? (
            <div className="animate-pulse space-y-3">
              <div className="h-4 bg-gray-200 rounded w-3/4"></div>
              <div className="h-20 bg-gray-200 rounded"></div>
            </div>
          ) : (
            <>
              <div className="relative mb-4">
                <Quote className="absolute -left-2 -top-2 text-[#632483]/10" size={32} />
                <p className="text-gray-700 italic relative z-10 leading-relaxed pl-4">
                  "{devotional?.verse}"
                </p>
                <p className="text-[#632483] font-bold text-sm text-right mt-2">— {devotional?.reference}</p>
              </div>
              <button 
                onClick={() => navigate('/bible')}
                className="w-full py-4 bg-gray-50 text-[#632483] font-black uppercase tracking-widest text-xs rounded-2xl hover:bg-gray-100 transition-colors flex items-center justify-center gap-2 border border-gray-100"
              >
                Meditar na Palavra <ChevronRight size={18} />
              </button>
            </>
          )}
        </div>
      </section>

      {/* Admin Panel Section */}
      {isAdmin && (
        <section className="bg-[#632483]/5 border border-[#632483]/10 rounded-[2.5rem] p-6">
          <h3 className="text-xs font-black text-[#632483] mb-4 flex items-center gap-2 uppercase tracking-[0.2em]">
             <Shield size={16} className="text-[#91C13E]" /> Controle Total Admin
          </h3>
          <div className="grid grid-cols-2 gap-4">
            <button 
              onClick={() => navigate('/admin/users')}
              className="bg-white p-4 rounded-2xl text-[10px] font-black text-[#632483] shadow-sm flex flex-col items-center gap-2 border border-purple-100 active:scale-95 transition-all"
            >
               <Users size={20} className="text-[#91C13E]" /> Gerenciar Membros
            </button>
            <button 
              onClick={() => navigate('/studies')}
              className="bg-white p-4 rounded-2xl text-[10px] font-black text-[#632483] shadow-sm flex flex-col items-center gap-2 border border-purple-100 active:scale-95 transition-all"
            >
               <BookOpen size={20} className="text-[#91C13E]" /> Editar Estudos
            </button>
            <button 
              onClick={() => navigate('/dynamics')}
              className="bg-white p-4 rounded-2xl text-[10px] font-black text-[#632483] shadow-sm flex flex-col items-center gap-2 border border-purple-100 active:scale-95 transition-all"
            >
               <Play size={20} className="text-[#91C13E]" /> Editar Dinâmicas
            </button>
            <button 
              onClick={() => setIsAddingDevotional(true)}
              className="bg-white p-4 rounded-2xl text-[10px] font-black text-[#632483] shadow-sm flex flex-col items-center gap-2 border border-purple-100 active:scale-95 transition-all"
            >
               <Heart size={20} className="text-[#91C13E]" /> Novo Devocional
            </button>
          </div>
        </section>
      )}

      {/* New Devotional Modal */}
      {isAddingDevotional && (
        <div className="fixed inset-0 z-[60] bg-black/60 flex items-center justify-center p-6 backdrop-blur-sm">
          <div className="bg-white w-full max-w-sm rounded-[3rem] p-8 space-y-6 shadow-2xl animate-in zoom-in duration-300">
            <div className="flex justify-between items-center">
              <h3 className="text-xl font-black text-[#632483] tracking-tighter uppercase italic">Novo Devocional</h3>
              <button onClick={() => setIsAddingDevotional(false)} className="p-2 bg-gray-100 rounded-full text-gray-400">
                <X size={20} />
              </button>
            </div>
            <div className="space-y-4">
              <input type="text" placeholder="Referência (Ex: João 3:16)" className="w-full bg-gray-50 border-none rounded-2xl px-5 py-4 focus:ring-2 focus:ring-[#632483] shadow-inner" />
              <textarea placeholder="Texto do Versículo" rows={2} className="w-full bg-gray-50 border-none rounded-2xl px-5 py-4 focus:ring-2 focus:ring-[#632483] shadow-inner" />
              <textarea placeholder="Mensagem Pastoral" rows={4} className="w-full bg-gray-50 border-none rounded-2xl px-5 py-4 focus:ring-2 focus:ring-[#632483] shadow-inner" />
            </div>
            <button className="w-full py-5 bg-gradient-to-r from-[#632483] to-[#91C13E] text-white font-black rounded-3xl flex items-center justify-center gap-2 shadow-xl uppercase tracking-widest text-xs">
              <Save size={20} /> PUBLICAR AGORA
            </button>
          </div>
        </div>
      )}

      {/* General Resources */}
      <div className="space-y-3 pb-6">
        <h3 className="text-[10px] font-black text-gray-400 uppercase tracking-[0.3em] pl-2">Recursos Bíblicos</h3>
        <div className="grid grid-cols-2 gap-4">
          <button 
            onClick={() => navigate('/studies')}
            className="bg-white p-5 rounded-[2rem] border border-gray-100 shadow-sm flex flex-col items-center gap-3 hover:bg-gray-50 transition-all active:scale-95 group"
          >
            <div className="w-14 h-14 bg-[#632483]/5 text-[#632483] rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform">
              <Calendar size={28} />
            </div>
            <span className="text-[10px] font-black text-gray-800 uppercase tracking-widest">Estudos</span>
          </button>
          <button 
            onClick={() => navigate('/dynamics')}
            className="bg-white p-5 rounded-[2rem] border border-gray-100 shadow-sm flex flex-col items-center gap-3 hover:bg-gray-50 transition-all active:scale-95 group"
          >
            <div className="w-14 h-14 bg-[#91C13E]/5 text-[#91C13E] rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform">
              <Play size={28} />
            </div>
            <span className="text-[10px] font-black text-gray-800 uppercase tracking-widest">Dinâmicas</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
