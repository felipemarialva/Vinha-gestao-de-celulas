
import React, { useState } from 'react';
import { Users, UserPlus, Shield, Award, Edit2, Trash2, Search, Filter, X, Save, Plus } from 'lucide-react';
import { UserRole } from '../types';

const AdminUsers: React.FC = () => {
  const [search, setSearch] = useState('');
  const [isAdding, setIsAdding] = useState(false);
  
  // Mock users
  const [users, setUsers] = useState([
    { id: '1', name: 'Ricardo Silva', email: 'ricardo@vinha.com', role: UserRole.LEADER, cell: 'Boas Novas' },
    { id: '2', name: 'Ana Oliveira', email: 'ana@vinha.com', role: UserRole.LEADER, cell: 'Videira Sul' },
    { id: '3', name: 'Pr. Anderson', email: 'anderson@vinha.com', role: UserRole.SUPERVISOR, cell: 'Regional Norte' },
    { id: '4', name: 'Juliana Santos', email: 'juli@membro.com', role: UserRole.MEMBER, cell: 'Boas Novas' },
  ]);

  const getRoleBadge = (role: UserRole) => {
    switch (role) {
      case UserRole.ADMIN: return 'bg-red-100 text-red-700';
      case UserRole.SUPERVISOR: return 'bg-[#632483] text-white';
      case UserRole.LEADER: return 'bg-[#91C13E] text-white';
      default: return 'bg-gray-100 text-gray-600';
    }
  };

  const filteredUsers = users.filter(u => 
    u.name.toLowerCase().includes(search.toLowerCase()) || 
    u.email.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-6 pb-20">
      <header className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-black text-[#632483] uppercase italic tracking-tighter">Membros & Líderes</h2>
          <p className="text-gray-500 text-xs font-bold uppercase tracking-widest">Gestão de Rebanho</p>
        </div>
        <button 
          onClick={() => setIsAdding(true)}
          className="w-12 h-12 bg-gradient-to-br from-[#632483] to-[#91C13E] text-white rounded-2xl shadow-xl flex items-center justify-center active:scale-90 transition-all"
        >
          <UserPlus size={24} />
        </button>
      </header>

      {isAdding && (
        <div className="fixed inset-0 z-[60] bg-black/60 flex items-center justify-center p-6 backdrop-blur-sm">
          <div className="bg-white w-full max-w-sm rounded-[3rem] p-8 space-y-6 shadow-2xl animate-in zoom-in duration-300">
            <div className="flex justify-between items-center">
              <h3 className="text-xl font-black text-[#632483] uppercase tracking-tighter italic">Novo Cadastro</h3>
              <button onClick={() => setIsAdding(false)} className="p-2 bg-gray-100 rounded-full text-gray-400">
                <X size={20} />
              </button>
            </div>
            <div className="space-y-4">
              <input type="text" placeholder="Nome Completo" className="w-full bg-gray-50 border-none rounded-2xl px-5 py-4 focus:ring-2 focus:ring-[#632483] shadow-inner" />
              <input type="email" placeholder="E-mail" className="w-full bg-gray-50 border-none rounded-2xl px-5 py-4 focus:ring-2 focus:ring-[#632483] shadow-inner" />
              <select className="w-full bg-gray-50 border-none rounded-2xl px-5 py-4 focus:ring-2 focus:ring-[#632483] shadow-inner font-bold text-gray-500 text-sm">
                <option value={UserRole.MEMBER}>Membro / Visitante</option>
                <option value={UserRole.LEADER}>Líder de Célula</option>
                <option value={UserRole.SUPERVISOR}>Supervisor</option>
                <option value={UserRole.ADMIN}>Administrador</option>
              </select>
              <input type="text" placeholder="Nome da Célula" className="w-full bg-gray-50 border-none rounded-2xl px-5 py-4 focus:ring-2 focus:ring-[#632483] shadow-inner" />
            </div>
            <button className="w-full py-5 bg-gradient-to-r from-[#632483] to-[#91C13E] text-white font-black rounded-3xl flex items-center justify-center gap-2 shadow-xl uppercase tracking-widest text-[10px]">
              <Save size={20} /> FINALIZAR CADASTRO
            </button>
          </div>
        </div>
      )}

      <div className="relative group">
        <div className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-300 group-focus-within:text-[#632483] transition-colors">
          <Search size={20} />
        </div>
        <input 
          type="text"
          placeholder="Pesquisar por nome ou cargo..."
          className="w-full pl-14 pr-6 py-4 rounded-2xl border border-gray-100 bg-white shadow-sm focus:outline-none focus:ring-2 focus:ring-[#632483] transition-all"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      <div className="space-y-3">
        {filteredUsers.map((u) => (
          <div key={u.id} className="bg-white p-5 rounded-[2rem] border border-gray-100 shadow-sm flex items-center justify-between group hover:shadow-md transition-all">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-gray-100 rounded-2xl flex items-center justify-center text-gray-400 group-hover:bg-[#632483]/5 group-hover:text-[#632483] transition-colors">
                {u.role === UserRole.ADMIN ? <Shield size={24} /> : u.role === UserRole.LEADER ? <Award size={24} /> : <Users size={24} />}
              </div>
              <div>
                <h4 className="font-black text-gray-800 tracking-tight">{u.name}</h4>
                <div className="flex items-center gap-2 mt-1">
                  <span className={`text-[9px] font-black uppercase px-2 py-0.5 rounded-lg tracking-widest ${getRoleBadge(u.role)}`}>
                    {u.role}
                  </span>
                  <span className="text-[10px] text-gray-400 font-bold uppercase">{u.cell}</span>
                </div>
              </div>
            </div>
            <div className="flex gap-1">
              <button className="p-2 text-gray-300 hover:text-[#632483] transition-colors">
                <Edit2 size={18} />
              </button>
              <button className="p-2 text-gray-300 hover:text-red-500 transition-colors">
                <Trash2 size={18} />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AdminUsers;
