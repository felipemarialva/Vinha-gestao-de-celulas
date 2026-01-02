
import React from 'react';
import { useAuth } from '../context/AuthContext';
import { UserRole } from '../types';
import { Shield, User as UserIcon, Award, Leaf } from 'lucide-react';

const Login: React.FC = () => {
  const { login } = useAuth();

  return (
    <div className="min-h-screen bg-indigo-900 flex flex-col items-center justify-center p-6 text-white">
      <div className="w-20 h-20 bg-emerald-400 rounded-3xl flex items-center justify-center mb-6 shadow-2xl rotate-3">
        <Leaf size={40} className="text-indigo-900" />
      </div>
      
      <h1 className="text-4xl font-bold mb-2 tracking-tight">VINHA</h1>
      <p className="text-indigo-200 mb-12 text-center">Gestão de Células e Discipulado</p>

      <div className="w-full max-w-sm space-y-4">
        <h2 className="text-sm font-bold text-indigo-300 uppercase tracking-widest text-center mb-6">Escolha seu Perfil para entrar</h2>
        
        <button 
          onClick={() => login(UserRole.MEMBER)}
          className="w-full bg-white/10 hover:bg-white/20 backdrop-blur-md p-5 rounded-3xl border border-white/10 flex items-center gap-4 transition-all"
        >
          <div className="w-12 h-12 bg-blue-500 rounded-2xl flex items-center justify-center">
            <UserIcon size={24} />
          </div>
          <div className="text-left">
            <div className="font-bold">Membro / Visitante</div>
            <div className="text-xs text-indigo-200">Bíblia, Estudos e Mapa</div>
          </div>
        </button>

        <button 
          onClick={() => login(UserRole.LEADER)}
          className="w-full bg-white/10 hover:bg-white/20 backdrop-blur-md p-5 rounded-3xl border border-white/10 flex items-center gap-4 transition-all"
        >
          <div className="w-12 h-12 bg-emerald-500 rounded-2xl flex items-center justify-center">
            <Award size={24} />
          </div>
          <div className="text-left">
            <div className="font-bold">Líder de Célula</div>
            <div className="text-xs text-indigo-200">Recursos + Enviar Relatórios</div>
          </div>
        </button>

        <button 
          onClick={() => login(UserRole.ADMIN)}
          className="w-full bg-indigo-600 hover:bg-indigo-500 p-5 rounded-3xl border border-indigo-400 flex items-center gap-4 transition-all shadow-xl"
        >
          <div className="w-12 h-12 bg-white text-indigo-600 rounded-2xl flex items-center justify-center">
            <Shield size={24} />
          </div>
          <div className="text-left">
            <div className="font-bold">Administrador</div>
            <div className="text-xs text-indigo-100">Controle Total do App</div>
          </div>
        </button>
      </div>

      <p className="mt-12 text-[10px] text-indigo-400 uppercase tracking-tighter">João 15:5 — "Eu sou a videira, vós as varas"</p>
    </div>
  );
};

export default Login;
